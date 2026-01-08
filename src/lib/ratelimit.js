/**
 * Rate Limiting Configuration
 * Uses Upstash Rate Limit for API protection
 */

import { Ratelimit } from '@upstash/ratelimit';
import redis from './redis';

// Rate limiters for different endpoints
export const rateLimiters = {
  // AI Generation endpoints - 10 requests per 10 seconds per user
  aiGeneration: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, '10 s'),
    analytics: true,
    prefix: 'ratelimit:ai',
  }),

  // Payment endpoints - 5 requests per minute per user
  payment: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    analytics: true,
    prefix: 'ratelimit:payment',
  }),

  // General API endpoints - 100 requests per minute per user
  general: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(100, '1 m'),
    analytics: true,
    prefix: 'ratelimit:general',
  }),

  // Free tier daily limit - 50 requests per day
  freeDaily: new Ratelimit({
    redis,
    limiter: Ratelimit.fixedWindow(50, '24 h'),
    analytics: true,
    prefix: 'ratelimit:free-daily',
  }),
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
 * Returns null if allowed, or NextResponse with 429 error
 */
export async function enforceRateLimit(identifier, type = 'general') {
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
}

export default rateLimiters;
