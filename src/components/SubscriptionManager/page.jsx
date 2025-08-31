"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  CreditCard,
  Download,
  Settings,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Crown,
  Zap,
  Sparkles,
  BarChart3,
  Clock,
  Package,
} from "lucide-react";
import Link from "next/link";

const SubscriptionManager = ({ userId, currentPlan = "free" }) => {
  const [subscription, setSubscription] = useState(null);
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const planDetails = {
    free: {
      name: "Free",
      icon: <Sparkles className="h-5 w-5" />,
      color: "text-gray-400",
      bgColor: "bg-gray-600",
    },
    pro: {
      name: "Pro",
      icon: <Zap className="h-5 w-5" />,
      color: "text-purple-400",
      bgColor: "bg-purple-600",
    },
    premium: {
      name: "Premium",
      icon: <Crown className="h-5 w-5" />,
      color: "text-yellow-400",
      bgColor: "bg-gradient-to-r from-yellow-500 to-orange-500",
    },
  };

  useEffect(() => {
    fetchSubscriptionData();
    fetchUsageData();
  }, [userId, currentPlan]);

  const fetchSubscriptionData = async () => {
    try {
      const response = await fetch(`/api/subscription?userId=${userId}`);
      const data = await response.json();
      if (response.ok) {
        setSubscription(data.subscription);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Failed to fetch subscription data");
    }
  };

  const fetchUsageData = async () => {
    try {
      const response = await fetch(`/api/usage?userId=${userId}&planId=${currentPlan}`);
      const data = await response.json();
      if (response.ok) {
        setUsage(data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Failed to fetch usage data");
    } finally {
      setLoading(false);
    }
  };

  const cancelSubscription = async () => {
    if (!subscription || !confirm("Are you sure you want to cancel your subscription?")) {
      return;
    }

    try {
      const response = await fetch(`/api/subscription?subscriptionId=${subscription.id}`, {
        method: "DELETE",
      });
      
      if (response.ok) {
        await fetchSubscriptionData();
        alert("Subscription cancelled successfully");
      } else {
        const data = await response.json();
        alert(data.error || "Failed to cancel subscription");
      }
    } catch (err) {
      alert("Failed to cancel subscription");
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getUsagePercentage = (used, limit) => {
    if (limit === -1) return 0; // Unlimited
    if (limit === 0) return 100; // Not available
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return "text-red-400";
    if (percentage >= 70) return "text-yellow-400";
    return "text-green-400";
  };

  if (loading) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/4 mb-4"></div>
          <div className="h-8 bg-gray-700 rounded w-1/2 mb-6"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
            <div className="h-4 bg-gray-700 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-700 rounded-xl p-6">
        <div className="flex items-center text-red-400 mb-2">
          <AlertCircle className="h-5 w-5 mr-2" />
          <span className="font-medium">Error</span>
        </div>
        <p className="text-red-300">{error}</p>
      </div>
    );
  }

  const currentPlanDetails = planDetails[currentPlan];

  return (
    <div className="space-y-6">
      {/* Current Plan Card */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className={`p-3 ${currentPlanDetails.bgColor} rounded-lg mr-4`}>
              {currentPlanDetails.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold">Current Plan</h3>
              <p className={`text-lg font-medium ${currentPlanDetails.color}`}>
                {currentPlanDetails.name}
              </p>
            </div>
          </div>
          <div className="text-right">
            {subscription?.status === "active" && (
              <div className="flex items-center text-green-400 mb-1">
                <CheckCircle className="h-4 w-4 mr-1" />
                <span className="text-sm">Active</span>
              </div>
            )}
            <Link href="/pricing">
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                <Package className="h-4 w-4 mr-2" />
                Change Plan
              </Button>
            </Link>
          </div>
        </div>

        {subscription && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-300 mb-3">Billing Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Billing Cycle:</span>
                  <span className="capitalize">{subscription.billingCycle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Current Period:</span>
                  <span>{formatDate(subscription.currentPeriodStart)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Next Billing:</span>
                  <span>{formatDate(subscription.currentPeriodEnd)}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-300 mb-3">Actions</h4>
              <div className="space-y-2">
                {currentPlan !== "free" && (
                  <Button
                    variant="outline"
                    className="w-full border-red-600 text-red-400 hover:bg-red-600/10"
                    onClick={cancelSubscription}
                  >
                    Cancel Subscription
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Invoice
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Usage Statistics */}
      {usage && (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center mb-6">
            <BarChart3 className="h-5 w-5 mr-2 text-blue-400" />
            <h3 className="text-xl font-bold">Usage Statistics</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Thumbnails */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">Thumbnails Generated</span>
                <span className="text-sm text-gray-400">
                  {usage.currentUsage.thumbnailsGenerated} / {usage.limits.thumbnailsPerMonth === -1 ? "Unlimited" : usage.limits.thumbnailsPerMonth}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <div
                  className={`h-2 rounded-full ${
                    usage.exceeded.thumbnails ? "bg-red-500" : "bg-blue-500"
                  }`}
                  style={{
                    width: `${getUsagePercentage(
                      usage.currentUsage.thumbnailsGenerated,
                      usage.limits.thumbnailsPerMonth
                    )}%`,
                  }}
                ></div>
              </div>
              <p className={`text-xs ${getUsageColor(
                getUsagePercentage(
                  usage.currentUsage.thumbnailsGenerated,
                  usage.limits.thumbnailsPerMonth
                )
              )}`}>
                {usage.remaining.thumbnails === -1 
                  ? "Unlimited remaining" 
                  : `${usage.remaining.thumbnails} remaining`}
              </p>
            </div>

            {/* Storage */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">Cloud Storage</span>
                <span className="text-sm text-gray-400">
                  {usage.currentUsage.storageUsed} MB / {usage.limits.cloudStorage === 0 ? "Not Available" : usage.limits.cloudStorage === -1 ? "Unlimited" : `${usage.limits.cloudStorage} MB`}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <div
                  className={`h-2 rounded-full ${
                    usage.exceeded.storage ? "bg-red-500" : "bg-green-500"
                  }`}
                  style={{
                    width: `${getUsagePercentage(
                      usage.currentUsage.storageUsed,
                      usage.limits.cloudStorage
                    )}%`,
                  }}
                ></div>
              </div>
              <p className={`text-xs ${getUsageColor(
                getUsagePercentage(
                  usage.currentUsage.storageUsed,
                  usage.limits.cloudStorage
                )
              )}`}>
                {usage.limits.cloudStorage === 0 
                  ? "Upgrade to use storage" 
                  : usage.remaining.storage === -1 
                    ? "Unlimited remaining" 
                    : `${usage.remaining.storage} MB remaining`}
              </p>
            </div>

            {/* Features */}
            <div>
              <span className="text-gray-300 block mb-2">Available Features</span>
              <div className="space-y-1 text-sm">
                <div className="flex items-center">
                  <CheckCircle className={`h-3 w-3 mr-2 ${usage.limits.formats.includes('youtube') ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={usage.limits.formats.includes('youtube') ? 'text-gray-300' : 'text-gray-500'}>
                    YouTube (16:9)
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className={`h-3 w-3 mr-2 ${usage.limits.formats.includes('shorts') ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={usage.limits.formats.includes('shorts') ? 'text-gray-300' : 'text-gray-500'}>
                    Shorts (9:16)
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className={`h-3 w-3 mr-2 ${usage.limits.bulkGeneration ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={usage.limits.bulkGeneration ? 'text-gray-300' : 'text-gray-500'}>
                    Bulk Generation
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className={`h-3 w-3 mr-2 ${!usage.limits.watermark ? 'text-green-400' : 'text-gray-500'}`} />
                  <span className={!usage.limits.watermark ? 'text-gray-300' : 'text-gray-500'}>
                    No Watermark
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <div className="flex items-center text-sm text-gray-400">
              <Clock className="h-4 w-4 mr-2" />
              <span>Usage resets on {formatDate(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1))}</span>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Prompt for Free Users */}
      {currentPlan === "free" && (
        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl p-6 border border-purple-500/20">
          <div className="flex items-center mb-4">
            <TrendingUp className="h-5 w-5 mr-2 text-purple-400" />
            <h3 className="text-lg font-bold">Unlock More Features</h3>
          </div>
          <p className="text-gray-300 mb-4">
            Upgrade to Pro or Premium to get access to Shorts format, bulk generation, cloud storage, and much more!
          </p>
          <Link href="/pricing">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Crown className="h-4 w-4 mr-2" />
              Upgrade Now
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default SubscriptionManager;
