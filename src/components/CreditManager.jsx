"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Coins, 
  Plus, 
  Zap, 
  Crown, 
  Sparkles,
  Info,
  ShoppingCart
} from "lucide-react";
import { useUserData } from "@/hooks/useUserData";
import { useRouter } from "next/navigation";

const CreditManager = () => {
  const { userData, refreshUserData } = useUserData();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const creditPacks = [
    {
      id: "starter",
      name: "Starter Pack",
      credits: 100,
      price: 100,
      thumbnails: Math.floor(100 / 30),
      icon: <Sparkles className="h-5 w-5" />,
      popular: false,
    },
    {
      id: "pro",
      name: "Pro Pack",
      credits: 500,
      price: 500,
      thumbnails: Math.floor(500 / 30),
      icon: <Zap className="h-5 w-5" />,
      popular: true,
    },
    {
      id: "premium",
      name: "Premium Pack",
      credits: 1000,
      price: 1000,
      thumbnails: Math.floor(1000 / 30),
      icon: <Crown className="h-5 w-5" />,
      popular: false,
    },
  ];

  const handleBuyCredits = (pack) => {
    router.push('/pricing');
  };

  const getCreditsColor = (credits) => {
    if (credits >= 100) return "text-green-400";
    if (credits >= 30) return "text-yellow-400";
    return "text-red-400";
  };

  const getCreditsStatus = (credits) => {
    if (credits >= 100) return "Sufficient";
    if (credits >= 30) return "Low";
    return "Insufficient";
  };

  return (
    <div className="space-y-6">
      {/* Current Credits */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Coins className="h-5 w-5 text-purple-400" />
            Credit Balance
          </h3>
          <Button
            onClick={refreshUserData}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white"
          >
            Refresh
          </Button>
        </div>

        <div className="text-center">
          <div className={`text-4xl font-bold ${getCreditsColor(userData?.credits || 0)} mb-2`}>
            {userData?.credits || 0}
          </div>
          <div className="text-gray-400 text-sm mb-2">Available Credits</div>
          <div className={`text-sm font-medium ${getCreditsColor(userData?.credits || 0)}`}>
            {getCreditsStatus(userData?.credits || 0)}
          </div>
        </div>

        {/* Credit Info */}
        <div className="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-blue-400 mt-0.5" />
            <div className="text-sm text-blue-300">
              <p className="font-medium mb-1">Credit System:</p>
              <p>• 30 credits = 1 generation</p>
              <p>• 1 generation = multiple thumbnails</p>
              <p>• 1 ₹ = 1 credit</p>
              <p>• Credits never expire</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gray-700/30 rounded-lg">
            <div className="text-lg font-bold text-purple-300">
              {Math.floor((userData?.credits || 0) / 30)}
            </div>
            <div className="text-xs text-gray-400">Generations Available</div>
          </div>
          <div className="text-center p-3 bg-gray-700/30 rounded-lg">
            <div className="text-lg font-bold text-blue-300">
              ₹{(userData?.credits || 0)}
            </div>
            <div className="text-xs text-gray-400">Credit Value</div>
          </div>
        </div>
      </div>

      {/* Quick Purchase */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-purple-400" />
          Buy Credits
        </h3>

        <div className="space-y-3">
          {creditPacks.map((pack) => (
            <div
              key={pack.id}
              className={`p-4 rounded-lg border transition-all ${
                pack.popular
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-gray-600 bg-gray-700/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    pack.popular ? "bg-purple-600" : "bg-gray-600"
                  }`}>
                    {pack.icon}
                  </div>
                  <div>
                    <div className="font-medium">{pack.name}</div>
                    <div className="text-sm text-gray-400">
                      {pack.credits} credits • ≈ {pack.thumbnails} generations
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">₹{pack.price}</div>
                  <Button
                    onClick={() => handleBuyCredits(pack)}
                    size="sm"
                    className={`mt-1 ${
                      pack.popular
                        ? "bg-purple-600 hover:bg-purple-700"
                        : "bg-gray-600 hover:bg-gray-700"
                    }`}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Buy
                  </Button>
                </div>
              </div>
              {pack.popular && (
                <div className="mt-2 text-xs text-purple-300 font-medium">
                  Most Popular Choice
                </div>
              )}
            </div>
          ))}
        </div>

        <Button
          onClick={() => router.push('/pricing')}
          className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          View All Credit Packs
        </Button>
        
        <div className="mt-3 text-center">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('switchTab', { detail: 'usage' }))}
            className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            📊 View Usage Analytics
          </button>
        </div>
      </div>

      {/* Low Credit Warning */}
      {userData?.credits < 30 && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
          <div className="flex items-center gap-2 text-red-400 mb-2">
            <Info className="h-4 w-4" />
            <span className="font-medium">Low Credits Warning</span>
          </div>
          <p className="text-red-300 text-sm mb-3">
            You don't have enough credits to generate thumbnails. Each generation requires 30 credits.
          </p>
          <Button
            onClick={() => router.push('/pricing')}
            size="sm"
            className="bg-red-600 hover:bg-red-700"
          >
            Buy Credits Now
          </Button>
        </div>
      )}
    </div>
  );
};

export default CreditManager;
