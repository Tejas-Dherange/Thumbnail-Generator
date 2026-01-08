/**
 * Environment Variable Validation
 * Validates required environment variables at startup
 */

import { z } from 'zod';

const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().url('DATABASE_URL must be a valid PostgreSQL connection string'),

  // AI Services
  GEMINI_API_KEY: z.string().min(1, 'GEMINI_API_KEY is required'),
  OPENAI_API_KEY: z.string().min(1, 'OPENAI_API_KEY is required'),

  // Authentication
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().min(1, 'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is required'),
  CLERK_SECRET_KEY: z.string().min(1, 'CLERK_SECRET_KEY is required'),

  // Payment (Razorpay)
  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),

  // Redis (Local or Upstash)
  REDIS_URL: z.string().optional(),
  UPSTASH_REDIS_REST_URL: z.string().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),

  //Cloudinary (Optional)
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),

  // Inngest (Queue Workers)
  INNGEST_EVENT_KEY: z.string().optional(),
  INNGEST_SIGNING_KEY: z.string().optional(),

  // Environment
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

// Validate and export environment variables
let env;

try {
  env = envSchema.parse(process.env);
} catch (error) {
  console.error('❌ Environment variable validation failed:');
  console.error(error.errors);
  throw new Error('Invalid environment variables. Please check your .env file.');
}

// Export validated environment variables
export { env };

// Helper to check if Redis is configured
export const isRedisConfigured = () => {
  return !!(env.REDIS_URL || (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN));
};

// Helper to check if Razorpay is configured
export const isRazorpayConfigured = () => {
  return !!(env.NEXT_PUBLIC_RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);
};

// Helper to check if Cloudinary is configured
export const isCloudinaryConfigured = () => {
  return !!(env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET);
};

// Helper to check if Inngest is configured
export const isInngestConfigured = () => {
  return !!(env.INNGEST_EVENT_KEY && env.INNGEST_SIGNING_KEY);
};

export default env;
