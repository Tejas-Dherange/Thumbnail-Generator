/**
 * Redis Client Configuration
 * Supports both local development (ioredis) and Vercel production (Upstash)
 */

import { Redis as UpstashRedis } from '@upstash/redis';
import Redis from 'ioredis';

const isProduction = process.env.NODE_ENV === 'production';
const isVercel = !!process.env.VERCEL;

// Use Upstash Redis on Vercel, ioredis locally
export const redis = ( isProduction || isVercel) && process.env.UPSTASH_REDIS_REST_URL
  ? UpstashRedis.fromEnv()
  : new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// Helper function to check Redis connection
export async function checkRedisConnection() {
  try {
    if (redis instanceof UpstashRedis) {
      await redis.ping();
    } else {
      await redis.ping();
    }
    return true;
  } catch (error) {
    console.error('Redis connection failed:', error);
    return false;
  }
}

export default redis;
