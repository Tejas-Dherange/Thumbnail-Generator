"use client";
import React, { useState, useEffect } from 'react';
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft,
  Activity,
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Coins,
  Image as ImageIcon,
  BarChart3,
  RefreshCw,
  Eye,
  CreditCard,
  Loader2,
  AlertCircle,
  Download,
  Filter,
  Users,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUserData } from '@/hooks/useUserData';
import UsageChart from '@/components/UsageChart';

export default function UsagePage() {
  const { user, isLoaded } = useUser();
  const { userData, loading: userDataLoading } = useUserData();
  const router = useRouter();
  const [usageData, setUsageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState(30); // days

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

  const fetchUsageData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/user/usage?days=${timeRange}`);
      const data = await response.json();

      if (response.ok) {
        setUsageData(data);
        setError(null);
      } else {
        setError(data.error || 'Failed to fetch usage data');
      }
    } catch (err) {
      console.error('Error fetching usage data:', err);
      setError('Failed to fetch usage data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoaded && user) {
      fetchUsageData();
    }
  }, [timeRange, isLoaded, user]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getUsageTrend = () => {
    if (!usageData?.dailyStats || usageData.dailyStats.length < 2) return null;
    
    const recent = usageData.dailyStats.slice(-7);
    const earlier = usageData.dailyStats.slice(-14, -7);
    
    if (earlier.length === 0) return null;
    
    const recentAvg = recent.reduce((sum, day) => sum + day.creditsUsed, 0) / recent.length;
    const earlierAvg = earlier.reduce((sum, day) => sum + day.creditsUsed, 0) / earlier.length;
    
    return recentAvg > earlierAvg ? 'up' : 'down';
  };

  // Loading state
  if (!isLoaded || !user || userDataLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-400" />
          <p className="text-muted-foreground">Loading your usage analytics...</p>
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

  const trend = getUsageTrend();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              
              <div>
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  Usage Analytics
                </h1>
              </div>
            </div>
            
            {/* Current Credits */}
            {userData && (
              <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 rounded-lg px-4 py-2">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-purple-400" />
                  <span className="text-purple-300 font-semibold">{userData.credits || 0}</span>
                  <span className="text-gray-400 text-sm">credits</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-purple-400" />
              <span className="text-sm text-gray-300">Time Range:</span>
              <div className="flex gap-1 bg-gray-800 rounded-lg p-1">
                {[7, 30, 90].map((days) => (
                  <button
                    key={days}
                    onClick={() => setTimeRange(days)}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      timeRange === days
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {days}d
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={fetchUsageData}
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="h-6 w-6 animate-spin text-purple-500" />
              <span className="ml-2 text-gray-400">Loading usage data...</span>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
              <div className="text-red-400 mb-4">{error}</div>
              <Button onClick={fetchUsageData} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
            </div>
          )}

          {/* Data Display */}
          {!loading && !error && usageData && (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <Coins className="h-6 w-6 text-purple-400" />
                    {trend && (
                      trend === 'up' ? 
                        <TrendingUp className="h-5 w-5 text-green-400" /> :
                        <TrendingDown className="h-5 w-5 text-red-400" />
                    )}
                  </div>
                  <div className="text-3xl font-bold text-purple-300 mb-1">
                    {usageData?.totalCreditsUsed || 0}
                  </div>
                  <div className="text-sm text-gray-400">Credits Used</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Last {timeRange} days
                  </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <ImageIcon className="h-6 w-6 text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-blue-300 mb-1">
                    {usageData?.totalGenerated || 0}
                  </div>
                  <div className="text-sm text-gray-400">Thumbnails Generated</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Total count
                  </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <BarChart3 className="h-6 w-6 text-green-400" />
                  </div>
                  <div className="text-3xl font-bold text-green-300 mb-1">
                    {usageData?.averagePerDay?.toFixed(1) || '0.0'}
                  </div>
                  <div className="text-sm text-gray-400">Avg Credits/Day</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Daily average
                  </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <CreditCard className="h-6 w-6 text-yellow-400" />
                  </div>
                  <div className="text-3xl font-bold text-yellow-300 mb-1">
                    ₹{usageData?.totalSpent || 0}
                  </div>
                  <div className="text-sm text-gray-400">Total Spent</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Credit value
                  </div>
                </div>
              </div>

              {/* Charts and Details */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Daily Usage Chart */}
                <div className="lg:col-span-2">
                  {usageData?.dailyStats && usageData.dailyStats.length > 0 ? (
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-purple-400" />
                        Daily Usage Trend
                      </h3>
                      <UsageChart data={usageData.dailyStats} />
                    </div>
                  ) : (
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-purple-400" />
                        Daily Usage Trend
                      </h3>
                      <div className="text-center py-12">
                        <Activity className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400">No usage data available for this period</p>
                        <p className="text-gray-500 text-sm mt-1">Start generating thumbnails to see your usage patterns</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-1">
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-purple-400" />
                      Recent Activity
                    </h3>
                    
                    {usageData?.recentUsage && usageData.recentUsage.length > 0 ? (
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {usageData.recentUsage.map((usage) => (
                          <div key={usage.id} className="p-4 bg-gray-700/30 rounded-lg border border-gray-600/50">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-600/20 rounded-lg">
                                  <ImageIcon className="h-4 w-4 text-purple-400" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-200">
                                    {usage.inputCount} thumbnail{usage.inputCount > 1 ? 's' : ''} generated
                                  </div>
                                  <div className="text-xs text-gray-400 mt-1">
                                    {formatDateTime(usage.createdAt)}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-medium text-purple-300">
                                  -{usage.creditsUsed}
                                </div>
                                <div className="text-xs text-gray-500">
                                  credits
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Clock className="h-8 w-8 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm">No recent activity</p>
                        <p className="text-gray-500 text-xs mt-1">Your recent generations will appear here</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Usage Insights */}
              <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-purple-300">
                  <Eye className="h-5 w-5" />
                  Usage Insights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3 text-sm">
                    {usageData?.totalCreditsUsed > 0 ? (
                      <>
                        <div className="flex items-center justify-between p-3 bg-purple-500/10 rounded-lg">
                          <span className="text-gray-300">Generations Created:</span>
                          <span className="font-medium text-purple-300">{usageData.sessionsCount || 0}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg">
                          <span className="text-gray-300">Thumbnails per Generation:</span>
                          <span className="font-medium text-blue-300">
                            {usageData.totalGenerated > 0 ? (usageData.totalGenerated / (usageData.sessionsCount || 1)).toFixed(1) : '0'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg">
                          <span className="text-gray-300">Credits per Thumbnail:</span>
                          <span className="font-medium text-green-300">
                            {usageData.totalGenerated > 0 ? Math.round(usageData.totalCreditsUsed / usageData.totalGenerated) : '0'}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-8">
                        <Users className="h-8 w-8 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-400">No usage data available</p>
                        <p className="text-gray-500 text-xs mt-1">Start generating thumbnails to see insights</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    {usageData?.averagePerDay > 0 && (
                      <>
                        <div className="flex items-center justify-between p-3 bg-yellow-500/10 rounded-lg">
                          <span className="text-gray-300">Daily Credit Usage:</span>
                          <span className="font-medium text-yellow-300">
                            {usageData.averagePerDay.toFixed(1)} credits/day
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-cyan-500/10 rounded-lg">
                          <span className="text-gray-300">Estimated Monthly:</span>
                          <span className="font-medium text-cyan-300">
                            {(usageData.averagePerDay * 30).toFixed(0)} credits
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-pink-500/10 rounded-lg">
                          <span className="text-gray-300">Est. Monthly Cost:</span>
                          <span className="font-medium text-pink-300">
                            ₹{(usageData.averagePerDay * 30).toFixed(0)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-4 justify-center pt-4">
                <Link href="/dashboard">
                  <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                    <ImageIcon className="h-4 w-4 mr-2" />
                    Generate More Thumbnails
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button variant="outline" className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Buy More Credits
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
