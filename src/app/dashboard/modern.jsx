"use client";
import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import {
  Loader2, Coins, History, ChevronLeft, ChevronRight,
  X, Image as ImageIcon, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUserData } from "@/hooks/useUserData";
import ThumbnailGenerator from "@/components/ThumbnailGenerator";
import CreditManager from "@/components/CreditManager";
import SavedThumbnails from "@/components/SavedThumbnails";
import TransactionHistory from "@/components/TransactionHistory";
import CreditUsage from "@/components/CreditUsage";
import CreditUsageWidget from "@/components/CreditUsageWidget";

/* ── Brand tokens ── */
const GOLD    = "oklch(0.879 0.169 91.605)";
const AMBER   = "oklch(0.828 0.189 84.429)";
const ORANGE  = "oklch(0.769 0.188 70.08)";
const DEEP    = "oklch(0.681 0.162 75.834)";
const DARK    = "#0a0805";
const SURFACE = "oklch(0.205 0 0)";

const TABS = [
  { id: "credits",  label: "Credits",  icon: Coins    },
  { id: "usage",    label: "Usage",    icon: History  },
  { id: "saved",    label: "Saved",    icon: ImageIcon },
  { id: "history",  label: "Pay",      icon: History  },
];

const ModernDashboard = () => {
  const { user, isLoaded } = useUser();
  const { userData, loading: userDataLoading } = useUserData();
  const router = useRouter();
  const [showSidePanel, setShowSidePanel] = useState(false);
  const [sidePanelTab, setSidePanelTab] = useState("credits");

  const AUTHORIZED_EMAILS = process.env.NEXT_PUBLIC_AUTHORIZED_MAILS
    ? process.env.NEXT_PUBLIC_AUTHORIZED_MAILS.split(",").map((e) => e.toLowerCase().trim())
    : ["tejudherange2182@gmail.com", "tejasdherange0099@gmail.com"];

  useEffect(() => {
    if (isLoaded) {
      if (!user) { router.push("/sign-in"); return; }
      const email = user.emailAddresses?.[0]?.emailAddress;
      if (!email || !AUTHORIZED_EMAILS.includes(email.toLowerCase())) {
        router.push("/");
      }
    }
  }, [isLoaded, user, router]);

  useEffect(() => {
    const handleTabSwitch = (e) => {
      setSidePanelTab(e.detail);
      setShowSidePanel(true);
    };
    window.addEventListener("switchTab", handleTabSwitch);
    return () => window.removeEventListener("switchTab", handleTabSwitch);
  }, []);

  const toggleSidePanel = () => setShowSidePanel((v) => !v);

  /* ── Loading ── */
  if (!isLoaded || !user || userDataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: DARK }}>
        <div className="text-center">
          <Loader2
            className="h-8 w-8 animate-spin mx-auto mb-4"
            style={{ color: GOLD }}
          />
          <p style={{ color: "#a1a1a1" }}>Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  const userEmail = user.emailAddresses?.[0]?.emailAddress;
  if (!userEmail || !AUTHORIZED_EMAILS.includes(userEmail.toLowerCase())) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: DARK }}>
        <p style={{ color: "#a1a1a1" }}>Access denied. Redirecting…</p>
      </div>
    );
  }

  const activeTab = TABS.find((t) => t.id === sidePanelTab);

  return (
    <div className="min-h-screen" style={{ background: DARK }}>

      {/* ── Top Bar ── */}
      <div
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl border-b"
        style={{
          background: `${DARK}cc`,
          borderColor: `${GOLD}/12`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="grid size-8 rounded-lg justify-items-center items-center"
              style={{ background: `linear-gradient(135deg, ${GOLD}, ${DEEP})` }}
            >
              <Sparkles className="size-4" style={{ color: DARK }} />
            </div>
            <h1 className="text-lg font-bold text-neutral-50">
              Vibe<span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
              >Thumb</span>
              <span className="text-sm font-normal ml-2" style={{ color: "#a1a1a1" }}>Studio</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Credits badge */}
            {userData && (
              <div
                className="hidden sm:flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm"
                style={{
                  background: `${GOLD}/15`,
                  border: `1px solid ${GOLD}/30`,
                }}
              >
                <Coins className="h-4 w-4" style={{ color: GOLD }} />
                <span className="font-semibold" style={{ color: AMBER }}>{userData.credits ?? 0}</span>
                <span style={{ color: "#a1a1a1" }}>credits</span>
              </div>
            )}

            {/* Menu toggle */}
            <Button
              onClick={toggleSidePanel}
              variant="outline"
              size="sm"
              className="transition-colors"
              style={{
                border: `1px solid ${GOLD}/30`,
                color: "#a1a1a1",
                background: "transparent",
              }}
            >
              <History className="h-4 w-4 mr-2" style={{ color: GOLD }} />
              <span className="hidden sm:inline">Menu</span>
              {showSidePanel
                ? <ChevronRight className="h-4 w-4 ml-1" />
                : <ChevronLeft  className="h-4 w-4 ml-1" />}
            </Button>
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="pt-16">
        <ThumbnailGenerator />
      </div>

      {/* ── Side Panel ── */}
      <div
        className={`fixed top-0 right-0 h-full backdrop-blur-xl border-l transform transition-transform duration-300 z-50 w-80 sm:w-96 ${
          showSidePanel ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: `${SURFACE}f2`,
          borderColor: `${GOLD}/15`,
        }}
      >
        <div className="h-full flex flex-col">
          {/* Panel header */}
          <div className="p-4 border-b" style={{ borderColor: `${GOLD}/12` }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-neutral-50 flex items-center gap-2">
                {activeTab && <activeTab.icon className="h-5 w-5" style={{ color: GOLD }} />}
                {sidePanelTab === "credits"
                  ? "Credits & Stats"
                  : sidePanelTab === "usage"
                  ? "Usage Analytics"
                  : sidePanelTab === "saved"
                  ? "Saved Thumbnails"
                  : "Transactions"}
              </h2>
              <Button
                onClick={toggleSidePanel}
                variant="ghost"
                size="sm"
                className="text-neutral-400 hover:text-neutral-50"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Tab navigation */}
            <div
              className="grid grid-cols-4 rounded-xl p-1"
              style={{ background: `${DARK}99` }}
            >
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSidePanelTab(tab.id)}
                  className="py-2 px-2 rounded-lg text-xs font-medium transition-all duration-200"
                  style={
                    sidePanelTab === tab.id
                      ? {
                          background: `linear-gradient(135deg, ${GOLD}, ${DEEP})`,
                          color: DARK,
                          fontWeight: 600,
                        }
                      : { color: "#a1a1a1" }
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Panel content */}
          <div className="flex-1 overflow-y-auto p-4">
            {sidePanelTab === "credits" ? (
              <div className="space-y-6">
                {userData && (
                  <div
                    className="rounded-xl p-5 text-center border"
                    style={{ background: `${GOLD}/8`, borderColor: `${GOLD}/20` }}
                  >
                    <div
                      className="text-4xl font-bold mb-1 text-transparent bg-clip-text"
                      style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
                    >
                      {userData.credits ?? 0}
                    </div>
                    <div className="text-sm" style={{ color: "#a1a1a1" }}>Available Credits</div>
                  </div>
                )}
                <CreditUsageWidget />
                <CreditManager />
              </div>
            ) : sidePanelTab === "usage" ? (
              <CreditUsage />
            ) : sidePanelTab === "saved" ? (
              <SavedThumbnails />
            ) : (
              <TransactionHistory />
            )}
          </div>
        </div>
      </div>

      {/* Overlay (mobile) */}
      {showSidePanel && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={toggleSidePanel}
        />
      )}
    </div>
  );
};

export default ModernDashboard;
