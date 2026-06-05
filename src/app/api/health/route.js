export const dynamic = 'force-dynamic';
/**
 * Health Check API Endpoint
 * Monitors application and dependency health
 */

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkRedisConnection } from '@/lib/redis';

export const runtime = 'nodejs';

export async function GET() {
  const healthCheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {},
  };

  let allHealthy = true;

  // Check Database Connection
  try {
    await prisma.$queryRaw`SELECT 1`;
    healthCheck.services.database = { status: 'healthy' };
  } catch (error) {
    healthCheck.services.database = { 
      status: 'unhealthy', 
      error: error.message 
    };
    allHealthy = false;
  }

  // Check Redis Connection
  try {
    const redisHealthy = await checkRedisConnection();
    healthCheck.services.redis = { 
      status: redisHealthy ? 'healthy' : 'unhealthy' 
    };
    if (!redisHealthy) allHealthy = false;
  } catch (error) {
    healthCheck.services.redis = { 
      status: 'unhealthy', 
      error: error.message 
    };
    allHealthy = false;
  }

  // Check Environment Variables
  const requiredEnvVars = [
    'DATABASE_URL',
    'GEMINI_API_KEY',
    'OPENAI_API_KEY',
    'CLERK_SECRET_KEY',
  ];

  const missingEnvVars = requiredEnvVars.filter(
    (envVar) => !process.env[envVar]
  );

  healthCheck.services.environment = {
    status: missingEnvVars.length === 0 ? 'healthy' : 'unhealthy',
    ...(missingEnvVars.length > 0 && { missingVars: missingEnvVars }),
  };

  if (missingEnvVars.length > 0) allHealthy = false;

  // Overall status
  healthCheck.status = allHealthy ? 'healthy' : 'degraded';

  return NextResponse.json(healthCheck, {
    status: allHealthy ? 200 : 503,
  });
}
