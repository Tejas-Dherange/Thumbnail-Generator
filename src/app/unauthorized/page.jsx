"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Shield, Home, Mail } from 'lucide-react';
import { useUser, SignOutButton } from '@clerk/nextjs';

export default function Unauthorized() {
  const { user } = useUser();
  const userEmail = user?.emailAddresses?.[0]?.emailAddress;

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-8">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 rounded-full blur-2xl opacity-30"></div>
            <div className="relative bg-card border border-border p-6 rounded-full shadow-2xl">
              <Shield className="h-12 w-12 text-red-400" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
          Access Restricted
        </h1>

        {/* Subtitle */}
        <h2 className="text-xl font-semibold mb-4 text-muted-foreground">
          Dashboard Access Not Authorized
        </h2>

        {/* Description */}
        <div className="mb-8 space-y-4">
          <p className="text-muted-foreground">
            Sorry, your account doesn&apos;t have permission to access the dashboard.
          </p>
          
          {userEmail && (
            <div className="bg-muted/30 p-4 rounded-lg border border-border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Mail className="h-4 w-4" />
                <span>Current account:</span>
              </div>
              <p className="text-foreground font-medium">{userEmail}</p>
            </div>
          )}

          <p className="text-sm text-muted-foreground">
            If you believe this is an error, please contact the administrator.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button
              variant="outline"
              className="border-border text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Home className="h-4 w-4 mr-2" />
              Go to Homepage
            </Button>
          </Link>
          
          <SignOutButton>
            <Button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white">
              Sign Out & Try Different Account
            </Button>
          </SignOutButton>
        </div>

        {/* Contact Info */}
        <div className="mt-8 p-4 bg-card/50 border border-border rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Need access?</strong> Contact the administrator with your email address.
          </p>
        </div>
      </div>
    </div>
  );
}
