import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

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

// Define API routes that require email authorization
const isRestrictedAPIRoute = createRouteMatcher(['/api/generateThumbnails', '/api/savedThumbnails']);

// Authorized email addresses for dashboard access
const AUTHORIZED_EMAILS = process.env.AUTHORIZED_MAILS ? 
  process.env.AUTHORIZED_MAILS.split(',').map(email => email.toLowerCase().trim()) : 
  ['tejudherange2182@gmail.com', 'tejasdherange0099@gmail.com'];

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

      // Additional check for dashboard routes AND restricted API routes
      if (isDashboardRoute(req) || isRestrictedAPIRoute(req)) {
        try {
          // Import clerkClient dynamically to avoid edge runtime issues
          const { clerkClient } = await import('@clerk/nextjs/server');
          const client = await clerkClient();
          const user = await client.users.getUser(session.userId);

          if (!user) {
            if (isDashboardRoute(req)) {
              const signInUrl = new URL('/sign-in', req.url);
              return NextResponse.redirect(signInUrl);
            } else {
              return NextResponse.json({ error: "User not found" }, { status: 401 });
            }
          }

          // Get the primary email address
          const userEmail = user.emailAddresses?.[0]?.emailAddress;

          // Check if user email is in the authorized list
          if (!userEmail || !AUTHORIZED_EMAILS.includes(userEmail.toLowerCase())) {
            if (isDashboardRoute(req)) {
              const homeUrl = new URL('/', req.url);
              return NextResponse.redirect(homeUrl);
            } else {
              return NextResponse.json({ 
                error: "Access restricted to authorized users only" 
              }, { status: 403 });
            }
          }
        } catch (error) {
          console.error('Error checking user authorization:', error);
          if (isDashboardRoute(req)) {
            const homeUrl = new URL('/', req.url);
            return NextResponse.redirect(homeUrl);
          } else {
            return NextResponse.json({ 
              error: "Authorization check failed" 
            }, { status: 500 });
          }
        }
      }
    } catch (error) {
      console.error('Middleware auth error:', error);
      // If there's any auth error, just continue without blocking
      return NextResponse.next();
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