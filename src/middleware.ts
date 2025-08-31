import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { clerkClient } from '@clerk/nextjs/server';

// Define protected routes that require authentication
const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/api/generateThumbnails',
  '/api/savedThumbnails',
  '/api/subscription',
  '/api/usage',
]);

// Define dashboard routes that require email authorization
const isDashboardRoute = createRouteMatcher(['/dashboard(.*)']);

// Authorized email addresses for dashboard access
const AUTHORIZED_EMAILS = process.env.AUTHORIZED_MAILS ? process.env.AUTHORIZED_MAILS.split(',').map(email => email.toLowerCase().trim()) : [];

console.log(AUTHORIZED_EMAILS);

export default clerkMiddleware(async (auth, req) => {
  // Check if this is a protected route
  if (isProtectedRoute(req)) {
    const session = await auth();

    // If user is not authenticated, redirect to sign-in
    if (!session.userId) {
      const signInUrl = new URL('/sign-in', req.url);
      signInUrl.searchParams.set('redirect_url', req.url);
      return NextResponse.redirect(signInUrl);
    }

    // Additional check for dashboard routes - email authorization
    if (isDashboardRoute(req)) {
      try {
        // Get user information including email from Clerk
        const client = await clerkClient();
        const user = await client.users.getUser(session.userId);

        if (!user) {
          // If we can't get user info, redirect to sign-in
          const signInUrl = new URL('/sign-in', req.url);
          return NextResponse.redirect(signInUrl);
        }

        // Get the primary email address
        const userEmail = user.emailAddresses?.[0]?.emailAddress;

        // Check if user email is in the authorized list
        if (!userEmail || !AUTHORIZED_EMAILS.includes(userEmail.toLowerCase())) {
          // Redirect unauthorized users to a "not authorized" page
          const unauthorizedUrl = new URL('/unauthorized', req.url);
          return NextResponse.redirect(unauthorizedUrl);
        }
      } catch (error) {
        console.error('Error checking user authorization:', error);
        // On error, redirect to sign-in for safety
        const signInUrl = new URL('/sign-in', req.url);
        return NextResponse.redirect(signInUrl);
      }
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