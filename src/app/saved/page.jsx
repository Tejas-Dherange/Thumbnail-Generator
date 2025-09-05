"use client";
import SavedThumbnails from "@/components/SavedThumbnails";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function SavedThumbnailsPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  // Authorized email addresses
  const AUTHORIZED_EMAILS = process.env.NEXT_PUBLIC_AUTHORIZED_MAILS ? 
    process.env.NEXT_PUBLIC_AUTHORIZED_MAILS.split(',').map(email => email.toLowerCase().trim()) : 
    ['tejudherange2182@gmail.com', 'tejasdherange0099@gmail.com'];

  // Check authorization
  useEffect(() => {
    if (isLoaded) {
      if (!user) {
        router.push('/sign-in');
        return;
      }
      
      const userEmail = user.emailAddresses?.[0]?.emailAddress;
      if (!userEmail || !AUTHORIZED_EMAILS.includes(userEmail.toLowerCase())) {
        router.push('/unauthorized');
        return;
      }
    }
  }, [isLoaded, user, router]);

  // Loading state
  if (!isLoaded || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-400" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Check authorization
  const userEmail = user.emailAddresses?.[0]?.emailAddress;
  if (!userEmail || !AUTHORIZED_EMAILS.includes(userEmail.toLowerCase())) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Access denied. Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <SavedThumbnails />
    </div>
  );
}
