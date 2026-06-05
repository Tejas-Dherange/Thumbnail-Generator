"use client";
import SavedThumbnails from "@/components/SavedThumbnails";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const GOLD="oklch(0.879 0.169 91.605)";const DARK="#0a0805";

export default function SavedThumbnailsPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const AUTHORIZED_EMAILS = process.env.NEXT_PUBLIC_AUTHORIZED_MAILS
    ? process.env.NEXT_PUBLIC_AUTHORIZED_MAILS.split(",").map(e=>e.toLowerCase().trim())
    : ["tejudherange2182@gmail.com","tejasdherange0099@gmail.com"];

  useEffect(()=>{
    if(isLoaded){
      if(!user){router.push("/sign-in");return;}
      const email=user.emailAddresses?.[0]?.emailAddress;
      if(!email||!AUTHORIZED_EMAILS.includes(email.toLowerCase()))router.push("/unauthorized");
    }
  },[isLoaded,user,router]);

  if(!isLoaded||!user){
    return(
      <div className="min-h-screen flex items-center justify-center" style={{background:DARK}}>
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" style={{color:GOLD}}/>
          <p style={{color:"#a1a1a1"}}>Loading...</p>
        </div>
      </div>
    );
  }

  const email=user.emailAddresses?.[0]?.emailAddress;
  if(!email||!AUTHORIZED_EMAILS.includes(email.toLowerCase())){
    return(
      <div className="min-h-screen flex items-center justify-center" style={{background:DARK}}>
        <p style={{color:"#a1a1a1"}}>Access denied. Redirecting...</p>
      </div>
    );
  }

  return(
    <div className="min-h-screen pt-20" style={{background:DARK}}>
      <SavedThumbnails/>
    </div>
  );
}
