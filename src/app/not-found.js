"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

const GOLD = "oklch(0.879 0.169 91.605)";
const DEEP = "oklch(0.681 0.162 75.834)";
const DARK = "#0a0805";
const SURF = "oklch(0.205 0 0)";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: DARK, color: "#f5f5f5" }}>
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="size-96 blur-[120px] animate-pulse rounded-full absolute -right-32 -top-32" style={{ background: `${GOLD}/15` }} />
        <div className="size-80 blur-[120px] animate-pulse rounded-full absolute -left-32 bottom-0" style={{ background: `${DEEP}/10` }} />
      </div>

      <div className="text-center px-6">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="grid size-14 rounded-2xl justify-items-center items-center shadow-xl" style={{ background: `linear-gradient(135deg, ${GOLD}, ${DEEP})`, boxShadow: `0 20px 40px ${GOLD}/30` }}>
            <Sparkles className="size-7" style={{ color: DARK }} />
          </div>
        </div>

        <h1
          className="text-8xl font-bold mb-4 text-transparent bg-clip-text"
          style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
        >
          404
        </h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="mb-10 max-w-md mx-auto" style={{ color: "#a1a1a1" }}>
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/">
            <Button
              className="rounded-xl px-6 py-3 font-semibold hover:scale-105 transition-transform"
              style={{ background: `linear-gradient(to right, ${GOLD}, ${DEEP})`, color: DARK, boxShadow: `0 12px 24px ${GOLD}/25` }}
            >
              <Home className="h-4 w-4 mr-2" /> Go Home
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="rounded-xl px-6 py-3"
            style={{ border: `1px solid ${GOLD}/25`, color: "#f5f5f5", background: `${SURF}/60` }}
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
