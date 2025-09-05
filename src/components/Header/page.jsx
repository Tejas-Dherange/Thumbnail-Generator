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
import { ModeToggle } from "@/components/ToggleTheme/page";
import { 
  Menu, 
  X, 
  Sparkles, 
  Home, 
  BarChart3, 
  Users, 
  Info,
  Crown,
  User,
  Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isSignedIn } = useUser();

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  const navigationLinks = [
    { 
      href: "/", 
      label: "Home", 
      icon: Home,
      public: true 
    },
    { 
      href: "/features", 
      label: "Features", 
      icon: Sparkles,
      public: true 
    },
    { 
      href: "/pricing", 
      label: "Pricing", 
      icon: BarChart3,
      public: true 
    },
    { 
      href: "/about", 
      label: "About", 
      icon: Info,
      public: true 
    },
    { 
      href: "/dashboard", 
      label: "Dashboard", 
      icon: Users,
      public: false // Only show when signed in
    },
    { 
      href: "/saved", 
      label: "Saved", 
      icon: ImageIcon,
      public: false // Only show when signed in
    },
    { 
      href: "/usage", 
      label: "Usage", 
      icon: ImageIcon,
      public: false // Only show when signed in
    }
  ];

  // Filter navigation links based on auth status
  const visibleLinks = navigationLinks.filter(link => 
    link.public || (isSignedIn && !link.public)
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg sm:text-xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            ThumbnailAI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-4">
            {visibleLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop Auth & Theme */}
        <div className="hidden md:flex items-center space-x-4">
          <ModeToggle />
          
          <SignedOut>
            <div className="flex items-center space-x-2">
              <SignInButton>
                <Button variant="ghost" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  Sign Up
                </Button>
              </SignUpButton>
            </div>
          </SignedOut>
          
          <SignedIn>
            <div className="flex items-center space-x-3">
              {/* User greeting */}
              <span className="text-sm text-muted-foreground">
                Hi, {user?.firstName || "Creator"}!
              </span>
              
              {/* Upgrade button for non-premium users */}
              <Link href="/pricing">
                <Button size="sm" variant="outline" className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10">
                  <Crown className="w-4 h-4 mr-1" />
                  Upgrade
                </Button>
              </Link>
              
              {/* User account button */}
              <UserButton 
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8",
                    userButtonPopoverCard: "bg-background border border-border",
                    userButtonPopoverText: "text-foreground"
                  }
                }}
                showName={false}
                userProfileMode="navigation"
                userProfileUrl="/user-profile"
              />
            </div>
          </SignedIn>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-2">
          <ModeToggle />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMenuOpen(!isMenuOpen);
            }}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container px-4 py-4 space-y-4">
            {/* Navigation Links */}
            <div className="space-y-2">
              {visibleLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile Auth Section */}
            <div className="pt-4 border-t">
              <SignedOut>
                <div className="space-y-2">
                  <SignInButton>
                    <Button variant="ghost" className="w-full justify-start" onClick={() => setIsMenuOpen(false)}>
                      <User className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" onClick={() => setIsMenuOpen(false)}>
                      Sign Up
                    </Button>
                  </SignUpButton>
                </div>
              </SignedOut>

              <SignedIn>
                <div className="space-y-3">
                  {/* User Info */}
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <UserButton 
                        appearance={{
                          elements: {
                            avatarBox: "w-8 h-8"
                          }
                        }}
                        showName={false}
                      />
                      <div>
                        <p className="text-sm font-medium">
                          {user?.firstName || "Creator"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user?.emailAddresses?.[0]?.emailAddress}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Mobile Upgrade Button */}
                  <Link href="/pricing" onClick={() => setIsMenuOpen(false)}>
                    <Button size="sm" variant="outline" className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10">
                      <Crown className="w-4 h-4 mr-2" />
                      Upgrade Plan
                    </Button>
                  </Link>
                </div>
              </SignedIn>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
