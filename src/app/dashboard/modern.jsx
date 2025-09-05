"use client";
import React, { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Loader2, Coins, History, ChevronLeft, ChevronRight, X, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useUserData } from "@/hooks/useUserData";
import ThumbnailGenerator from "@/components/ThumbnailGenerator";
import CreditManager from "@/components/CreditManager";
import SavedThumbnails from "@/components/SavedThumbnails";
import TransactionHistory from "@/components/TransactionHistory";
import CreditUsage from "@/components/CreditUsage";
import CreditUsageWidget from "@/components/CreditUsageWidget";

const ModernDashboard = () => {
  const { user, isLoaded } = useUser();
  const { userData, loading: userDataLoading } = useUserData();
  const router = useRouter();
  const [showSidePanel, setShowSidePanel] = useState(false);
  const [sidePanelTab, setSidePanelTab] = useState("credits");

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
        router.push('/');
        return;
      }
    }
  }, [isLoaded, user, router]);

  // Listen for tab switch events
  useEffect(() => {
    const handleTabSwitch = (event) => {
      setSidePanelTab(event.detail);
      setShowSidePanel(true);
    };

    window.addEventListener('switchTab', handleTabSwitch);
    return () => window.removeEventListener('switchTab', handleTabSwitch);
  }, []);

  const toggleSidePanel = () => setShowSidePanel(!showSidePanel);

  // Loading state
  if (!isLoaded || !user || userDataLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-400" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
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
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-gray-700">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  AI Thumbnail Generator
                </span>
              </h1>
            </div>

            <div className="flex items-center gap-4">
              {/* Credits Display */}
              {userData && (
                <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 rounded-lg px-3 py-1.5">
                  <Coins className="h-4 w-4 text-purple-400" />
                  <span className="text-purple-300 font-semibold text-sm">{userData.credits || 0}</span>
                  <span className="text-gray-400 text-xs">credits</span>
                </div>
              )}
              
              {/* Menu Button */}
              <Button
                onClick={toggleSidePanel}
                variant="outline"
                size="sm"
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <History className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Menu</span>
                {showSidePanel ? (
                  <ChevronRight className="h-4 w-4 ml-1" />
                ) : (
                  <ChevronLeft className="h-4 w-4 ml-1" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16">
        <ThumbnailGenerator />
      </div>

      {/* Side Panel */}
      <div className={`fixed top-0 right-0 h-full bg-gray-900/95 backdrop-blur-sm border-l border-gray-700 transform transition-transform duration-300 z-50 ${
        showSidePanel ? "translate-x-0" : "translate-x-full"
      } w-80 sm:w-96`}>
        <div className="h-full flex flex-col">
          {/* Panel Header */}
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                {sidePanelTab === "credits" ? (
                  <>
                    <Coins className="h-5 w-5 text-purple-400" />
                    Credits & Stats
                  </>
                ) : sidePanelTab === "usage" ? (
                  <>
                    <History className="h-5 w-5 text-purple-400" />
                    Usage Analytics
                  </>
                ) : sidePanelTab === "saved" ? (
                  <>
                    <ImageIcon className="h-5 w-5 text-purple-400" />
                    Saved Thumbnails
                  </>
                ) : (
                  <>
                    <History className="h-5 w-5 text-purple-400" />
                    Transactions
                  </>
                )}
              </h2>
              <Button
                onClick={toggleSidePanel}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Tab Navigation */}
            <div className="grid grid-cols-4 bg-gray-800/50 rounded-lg p-1">
              <button
                onClick={() => setSidePanelTab("credits")}
                className={`py-2 px-2 rounded-md text-xs font-medium transition-colors ${
                  sidePanelTab === "credits"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Credits
              </button>
              <button
                onClick={() => setSidePanelTab("usage")}
                className={`py-2 px-2 rounded-md text-xs font-medium transition-colors ${
                  sidePanelTab === "usage"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Usage
              </button>
              <button
                onClick={() => setSidePanelTab("saved")}
                className={`py-2 px-2 rounded-md text-xs font-medium transition-colors ${
                  sidePanelTab === "saved"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Saved
              </button>
              <button
                onClick={() => setSidePanelTab("history")}
                className={`py-2 px-2 rounded-md text-xs font-medium transition-colors ${
                  sidePanelTab === "history"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Payments
              </button>
            </div>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {sidePanelTab === "credits" ? (
              <div className="space-y-6">
                {/* Current Credits Display */}
                {userData && (
                  <div className="bg-card/50 rounded-lg p-4 border border-gray-600">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-300 mb-1">
                        {userData.credits || 0}
                      </div>
                      <div className="text-sm text-gray-400">Available Credits</div>
                    </div>
                  </div>
                )}
                
                {/* Usage Widget */}
                <CreditUsageWidget />
                
                {/* Credit Manager */}
                <CreditManager />
              </div>
            ) : sidePanelTab === "usage" ? (
              <div className="h-full">
                <CreditUsage />
              </div>
            ) : sidePanelTab === "saved" ? (
              <div className="h-full">
                <SavedThumbnails />
              </div>
            ) : (
              <div className="h-full">
                <TransactionHistory />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {showSidePanel && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidePanel}
        />
      )}
    </div>
  );
};

export default ModernDashboard;
