import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { PrismaClient } from '@/generated/prisma';

const prisma = new PrismaClient();

// Define protected routes that require authentication (any user)
const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/api/savedThumbnails',
  '/api/usage',
  '/api/generateThumbnails',
  '/api/user(.*)',
]);

// Define routes that require ADMIN or MODERATOR role ONLY
const isAdminRoute = createRouteMatcher([
  '/dashboard/admin(.*)',  // Only /dashboard/admin/* requires admin
  '/api/admin(.*)',
]);

// Simple in-memory cache for user roles (1 minute TTL)
const roleCache = new Map<string, { role: string; timestamp: number }>();
const CACHE_TTL = 60 * 1000; // 1 minute

async function getUserRole(clerkUserId: string): Promise<string | null> {
  // Check cache first
  const cached = roleCache.get(clerkUserId);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.role;
  }

  try {
    // Query database for user role
    const user = await prisma.user.findUnique({
      where: { clerkUserId },
      select: { role: true, isActive: true, deletedAt: true },
    });

    if (!user || user.deletedAt || !user.isActive) {
      return null;
    }

    // Cache the role
    roleCache.set(clerkUserId, { role: user.role, timestamp: Date.now() });

    return user.role;
  } catch (error) {
    console.error('Error fetching user role:', error);
    return null;
  }
}

export default clerkMiddleware(async (auth, req) => {
  // Skip middleware for sign-out related paths
  if (req.nextUrl.pathname.includes('/api/auth/signout') ||
    req.nextUrl.pathname.includes('/sign-out') ||
    req.nextUrl.searchParams.has('__clerk_handshake') ||
    req.nextUrl.searchParams.has('__clerk_db_jwt')) {
    return NextResponse.next();
  }

  // Check if this is a protected route
  if (isProtectedRoute(req)) {
    try {
      const session = await auth();

      // If user is not authenticated, redirect to sign-in
      if (!session.userId) {
        const signInUrl = new URL('/sign-in', req.url);
        signInUrl.searchParams.set('redirect_url', req.url);
        return NextResponse.redirect(signInUrl);
      }

      // Additional role check ONLY for admin routes
      if (isAdminRoute(req)) {
        const userRole = await getUserRole(session.userId);

        if (!userRole) {
          // User not found, inactive, or deleted
          const homeUrl = new URL('/', req.url);
          return NextResponse.redirect(homeUrl);
        }

        // Check if user has required role (ADMIN or MODERATOR)
        if (userRole !== 'ADMIN' && userRole !== 'MODERATOR') {
          const unauthorizedUrl = new URL('/unauthorized', req.url);
          return NextResponse.redirect(unauthorizedUrl);
        }
      }
    } catch (error) {
      console.error('Middleware auth error:', error);
      // If there's any auth error, deny access for security
      if (isAdminRoute(req)) {
        const homeUrl = new URL('/', req.url);
        return NextResponse.redirect(homeUrl);
      }
      return NextResponse.json({
        error: "Authorization check failed"
      }, { status: 500 });
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};