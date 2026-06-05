/**
 * Redis Client Configuration
 * Supports both local development (ioredis) and Vercel production (Upstash)
 * Lazy-initialised to avoid build-time connection attempts.
 */

const isProduction = process.env.NODE_ENV === 'production';
const isVercel = !!process.env.VERCEL;
const useUpstash = (isProduction || isVercel) && !!process.env.UPSTASH_REDIS_REST_URL;

// Lazy singleton — created on first access, not at import time
let _redis = null;

function getRedis() {
  if (_redis) return _redis;

  if (useUpstash) {
    const { Redis: UpstashRedis } = require('@upstash/redis');
    _redis = UpstashRedis.fromEnv();
  } else {
    const Redis = require('ioredis');
    _redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
  }

  return _redis;
}

// Helper function to check Redis connection
export async function checkRedisConnection() {
  try {
    const client = getRedis();
    await client.ping();
    return true;
  } catch (error) {
    console.error('Redis connection failed:', error);
    return false;
  }
}

// Named export for direct use (lazy)
export const redis = new Proxy({}, {
  get(_, prop) {
    return (...args) => getRedis()[prop](...args);
  }
});

export default redis;
