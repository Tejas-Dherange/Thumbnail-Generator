/**
 * Rate Limiting Configuration
 * Uses Upstash Rate Limit for production, simple in-memory for local dev
 */

import { Ratelimit } from '@upstash/ratelimit';
import redis from './redis';
import Redis from 'ioredis';

const isProduction = process.env.NODE_ENV === 'production';
const isVercel = !!process.env.VERCEL;
const useUpstash = (isProduction || isVercel) && process.env.UPSTASH_REDIS_REST_URL;

// Simple in-memory rate limiter for local development
class SimpleRateLimiter {
  constructor(maxRequests, windowMs) {
    this.maxRequests = maxRequests; // Renamed to avoid shadowing limit() method
    this.windowMs = windowMs;
    this.requests = new Map();
  }

  async limit(identifier) {
    const now = Date.now();
    const userRequests = this.requests.get(identifier) || [];
    
    // Remove old requests outside the window
    const windowStart = now - this.windowMs;
    const recentRequests = userRequests.filter(time => time > windowStart);
    
    const success = recentRequests.length < this.maxRequests;
    
    if (success) {
      recentRequests.push(now);
      this.requests.set(identifier, recentRequests);
    }
    
    return {
      success,
      limit: this.maxRequests,
      remaining: Math.max(0, this.maxRequests - recentRequests.length - (success ? 1 : 0)),
      reset: now + this.windowMs,
    };
  }
}

// Rate limiters for different endpoints
export const rateLimiters = useUpstash ? {
  // Production: Use Upstash Rate Limit
  aiGeneration: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, '10 s'),
    analytics: true,
    prefix: 'ratelimit:ai',
  }),

  payment: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    analytics: true,
    prefix: 'ratelimit:payment',
  }),

  general: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(100, '1 m'),
    analytics: true,
    prefix: 'ratelimit:general',
  }),

  freeDaily: new Ratelimit({
    redis,
    limiter: Ratelimit.fixedWindow(50, '24 h'),
    analytics: true,
    prefix: 'ratelimit:free-daily',
  }),
} : {
  // Local Development: Use simple in-memory limiter
  aiGeneration: new SimpleRateLimiter(10, 10000), // 10 req per 10s
  payment: new SimpleRateLimiter(5, 60000), // 5 req per minute
  general: new SimpleRateLimiter(100, 60000), // 100 req per minute
  freeDaily: new SimpleRateLimiter(50, 24 * 60 * 60 * 1000), // 50 per day
};

/**
 * Check rate limit for a user
 * @param {string} identifier - User ID or IP address
 * @param {'aiGeneration'|'payment'|'general'|'freeDaily'} type - Rate limit type
 * @returns {Promise<{success: boolean, limit: number, remaining: number, reset: number}>}
 */
export async function checkRateLimit(identifier, type = 'general') {
  const limiter = rateLimiters[type];
  
  if (!limiter) {
    throw new Error(`Invalid rate limit type: ${type}`);
  }

  // Debug: Check if limiter has the limit method
  if (typeof limiter.limit !== 'function') {
    console.error('Rate limiter error:', {
      type,
      limiter,
      hasLimit: !!limiter.limit,
      limitType: typeof limiter.limit,
      useUpstash,
      isProduction,
      isVercel,
    });
    throw new Error(`Rate limiter for type "${type}" does not have a limit() method`);
  }

  const { success, limit, remaining, reset } = await limiter.limit(identifier);

  return {
    success,
    limit,
    remaining,
    reset,
  };
}

/**
 * Middleware helper to enforce rate limiting
 * Returns null if allowed, or error object if rate limited
 */
export async function enforceRateLimit(identifier, type = 'general') {
  try {
    const { success, limit, remaining, reset } = await checkRateLimit(identifier, type);

    if (!success) {
      return {
        error: 'Rate limit exceeded',
        limit,
        remaining: 0,
        reset: new Date(reset).toISOString(),
        retryAfter: Math.ceil((reset - Date.now()) / 1000),
      };
    }

    return null; // Allowed
  } catch (error) {
    console.error('Rate limit check failed:', error);
    // On error, allow the request (fail open for better UX)
    return null;
  }
}

export default rateLimiters;

