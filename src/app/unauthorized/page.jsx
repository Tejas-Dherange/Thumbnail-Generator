"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, Home, Mail } from "lucide-react";
import { useUser, SignOutButton } from "@clerk/nextjs";

const GOLD="oklch(0.879 0.169 91.605)";const DEEP="oklch(0.681 0.162 75.834)";const DARK="#0a0805";const SURF="oklch(0.205 0 0)";const MUTED="#a1a1a1";

export default function Unauthorized() {
  const { user } = useUser();
  const userEmail = user?.emailAddresses?.[0]?.emailAddress;

  return(
    <div className="min-h-screen flex items-center justify-center px-6" style={{background:DARK,color:"#f5f5f5"}}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="size-96 blur-[120px] animate-pulse rounded-full absolute -right-32 -top-32" style={{background:"oklch(0.704 0.191 22.216)/15"}}/>
      </div>

      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 blur-2xl rounded-full opacity-30" style={{background:"linear-gradient(to right,oklch(0.704 0.191 22.216),oklch(0.769 0.188 70.08))"}}/>
            <div className="relative grid size-20 rounded-full justify-items-center items-center border"
              style={{background:`${SURF}`,borderColor:"oklch(0.704 0.191 22.216)/30"}}>
              <Shield className="h-10 w-10 text-red-400"/>
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-3 text-transparent bg-clip-text"
          style={{backgroundImage:"linear-gradient(to right,#f87171,#fb923c)"}}>
          Access Restricted
        </h1>
        <h2 className="text-xl font-semibold mb-6" style={{color:MUTED}}>Dashboard Access Not Authorized</h2>

        <div className="mb-8 space-y-4">
          <p style={{color:MUTED}}>Sorry, your account doesn&apos;t have permission to access the dashboard.</p>

          {userEmail&&(
            <div className="rounded-xl p-4 border text-left" style={{background:`${SURF}`,borderColor:`${GOLD}/15`}}>
              <div className="flex items-center gap-2 text-sm mb-1" style={{color:MUTED}}>
                <Mail className="h-4 w-4"/> Current account:
              </div>
              <p className="font-medium">{userEmail}</p>
            </div>
          )}

          <p className="text-sm" style={{color:MUTED}}>If you believe this is an error, please contact the administrator.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button variant="outline" className="rounded-xl px-6 py-3"
              style={{border:`1px solid ${GOLD}/25`,color:"#f5f5f5"}}>
              <Home className="h-4 w-4 mr-2"/> Go to Homepage
            </Button>
          </Link>
          <SignOutButton>
            <Button className="rounded-xl px-6 py-3 font-semibold"
              style={{background:"linear-gradient(to right,#dc2626,#ea580c)",color:"#fff"}}>
              Sign Out & Try Again
            </Button>
          </SignOutButton>
        </div>

        <div className="mt-8 rounded-xl p-4 border" style={{background:`${SURF}/50`,borderColor:`${GOLD}/12`}}>
          <p className="text-sm" style={{color:MUTED}}>
            <strong style={{color:"#f5f5f5"}}>Need access?</strong> Contact the administrator with your email address.
          </p>
        </div>
      </div>
    </div>
  );
}
