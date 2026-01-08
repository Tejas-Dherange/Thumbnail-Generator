/**
 * Script to promote a user to ADMIN role
 * Usage: node scripts/makeAdmin.js YOUR_CLERK_USER_ID
 */

import { PrismaClient } from '../src/generated/prisma/index.js';

const prisma = new PrismaClient();

async function makeAdmin(clerkUserId) {
  try {
    const user = await prisma.user.update({
      where: { clerkUserId },
      data: { role: 'ADMIN' },
    });

    console.log('✅ User promoted to ADMIN successfully!');
    console.log('User:', {
      id: user.id,
      email: user.email,
      role: user.role,
      clerkUserId: user.clerkUserId,
    });
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

const clerkUserId = process.argv[2];

if (!clerkUserId) {
  console.error('❌ Please provide a Clerk User ID');
  console.log('Usage: node scripts/makeAdmin.js YOUR_CLERK_USER_ID');
  console.log('\nTo find your Clerk User ID:');
  console.log('1. Sign in to your app');
  console.log('2. Check the browser console or Clerk Dashboard');
  process.exit(1);
}

makeAdmin(clerkUserId);
