"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import {
  Menu,
  X,
  Sparkles,
  Home,
  BarChart3,
  Info,
  Crown,
  User,
  Image as ImageIcon,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isSignedIn } = useUser();

  // Detect scroll to intensify blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setIsMenuOpen(false);
    if (isMenuOpen) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMenuOpen]);

  const publicLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/features", label: "Features", icon: Sparkles },
    { href: "/pricing", label: "Pricing", icon: BarChart3 },
    { href: "/about", label: "About", icon: Info },
  ];

  const privateLinks = [
    { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { href: "/saved", label: "Saved", icon: ImageIcon },
    { href: "/usage", label: "Usage", icon: ImageIcon },
  ];

  const visibleLinks = [
    ...publicLinks,
    ...(isSignedIn ? privateLinks : []),
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[oklch(0.879_0.169_91.605/0.12)] bg-[#0a0805]/90 backdrop-blur-xl shadow-lg shadow-black/20"
          : "border-b border-transparent bg-[#0a0805]/70 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative grid size-9 bg-gradient-to-br from-[oklch(0.879_0.169_91.605)] to-[oklch(0.681_0.162_75.834)] shadow-lg shadow-[oklch(0.769_0.188_70.08)]/30 rounded-xl justify-items-center items-center transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="size-5 text-[#0a0805]" />
          </div>
          <span className="font-bold text-lg sm:text-xl leading-7 tracking-tight text-neutral-50">
            Vibe
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[oklch(0.879_0.169_91.605)] to-[oklch(0.681_0.162_75.834)]">
              Thumb
            </span>
          </span>
        </Link>

        {/* ── Desktop Nav Pills ── */}
        <div className="hidden md:flex">
          <div className="flex backdrop-blur bg-[oklch(0.205_0_0)]/60 border border-[oklch(0.879_0.169_91.605)]/12 rounded-full p-1 items-center gap-1">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors font-medium rounded-full text-[#a1a1a1] hover:text-neutral-50 text-sm leading-5 px-4 py-2 hover:bg-[oklch(0.879_0.169_91.605)]/10"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* ── Desktop Auth ── */}
        <div className="hidden md:flex items-center gap-3">
          <SignedOut>
            <SignInButton>
              <Button
                variant="ghost"
                className="rounded-full text-[#a1a1a1] hover:text-neutral-50 text-sm px-4"
              >
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton>
              <Button className="shadow-lg shadow-[oklch(0.769_0.188_70.08)]/30 transition-transform hover:scale-105 bg-gradient-to-r from-[oklch(0.879_0.169_91.605)] to-[oklch(0.681_0.162_75.834)] font-semibold rounded-full text-[#0a0805] px-5 text-sm">
                Get Started
                <ArrowRight className="size-4 ml-1" />
              </Button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#a1a1a1]">
                Hi, {user?.firstName || "Creator"}!
              </span>
              <Link href="/pricing">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full border-[oklch(0.879_0.169_91.605)]/40 text-[oklch(0.879_0.169_91.605)] hover:bg-[oklch(0.879_0.169_91.605)]/10 text-xs"
                >
                  <Crown className="size-3.5 mr-1" />
                  Upgrade
                </Button>
              </Link>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8",
                    userButtonPopoverCard:
                      "bg-[#0a0805] border border-[oklch(0.879_0.169_91.605)]/20",
                    userButtonPopoverText: "text-neutral-50",
                  },
                }}
                showName={false}
                userProfileMode="navigation"
                userProfileUrl="/user-profile"
              />
            </div>
          </SignedIn>
        </div>

        {/* ── Mobile Hamburger ── */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMenuOpen(!isMenuOpen);
            }}
            className="p-2 rounded-lg text-[#a1a1a1] hover:text-neutral-50 hover:bg-[oklch(0.205_0_0)] transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[oklch(0.879_0.169_91.605)]/10 bg-[#0a0805]/95 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">

            {/* Nav links */}
            {visibleLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#a1a1a1] hover:text-neutral-50 hover:bg-[oklch(0.205_0_0)] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="size-4 text-[oklch(0.879_0.169_91.605)]" />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {/* Auth section */}
            <div className="pt-3 border-t border-[oklch(0.879_0.169_91.605)]/10 space-y-2">
              <SignedOut>
                <SignInButton>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-[#a1a1a1] hover:text-neutral-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="size-4 mr-2" />
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton>
                  <Button
                    className="w-full bg-gradient-to-r from-[oklch(0.879_0.169_91.605)] to-[oklch(0.681_0.162_75.834)] text-[#0a0805] font-semibold"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started Free
                    <ArrowRight className="size-4 ml-2" />
                  </Button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                <div className="flex items-center justify-between p-3 bg-[oklch(0.205_0_0)] rounded-xl">
                  <div className="flex items-center gap-3">
                    <UserButton
                      appearance={{
                        elements: { avatarBox: "w-8 h-8" },
                      }}
                      showName={false}
                    />
                    <div>
                      <p className="text-sm font-medium text-neutral-50">
                        {user?.firstName || "Creator"}
                      </p>
                      <p className="text-xs text-[#a1a1a1]">
                        {user?.emailAddresses?.[0]?.emailAddress}
                      </p>
                    </div>
                  </div>
                </div>
                <Link href="/pricing" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-[oklch(0.879_0.169_91.605)]/40 text-[oklch(0.879_0.169_91.605)] hover:bg-[oklch(0.879_0.169_91.605)]/10"
                  >
                    <Crown className="size-4 mr-2" />
                    Upgrade Plan
                  </Button>
                </Link>
              </SignedIn>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
