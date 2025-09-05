"use client";
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Coins,
  Image as ImageIcon,
  BarChart3,
  Activity,
  RefreshCw,
  Eye,
  CreditCard
} from 'lucide-react';

const CreditUsage = () => {
  const [usageData, setUsageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState(30); // days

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
    fetchUsageData();
  }, [timeRange]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <RefreshCw className="h-6 w-6 animate-spin text-purple-500" />
        <span className="ml-2 text-gray-400">Loading usage data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-400 mb-4">{error}</div>
        <Button onClick={fetchUsageData} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Retry
        </Button>
      </div>
    );
  }

  const trend = getUsageTrend();

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Activity className="h-5 w-5 text-purple-400" />
          Credit Usage
        </h3>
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

      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <Coins className="h-5 w-5 text-purple-400" />
            {trend && (
              trend === 'up' ? 
                <TrendingUp className="h-4 w-4 text-green-400" /> :
                <TrendingDown className="h-4 w-4 text-red-400" />
            )}
          </div>
          <div className="text-2xl font-bold text-purple-300">
            {usageData?.totalCreditsUsed || 0}
          </div>
          <div className="text-sm text-gray-400">Credits Used</div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <ImageIcon className="h-5 w-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-blue-300">
            {usageData?.totalGenerated || 0}
          </div>
          <div className="text-sm text-gray-400">Thumbnails</div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="h-5 w-5 text-green-400" />
          </div>
          <div className="text-xl font-bold text-green-300">
            {usageData?.averagePerDay?.toFixed(1) || '0.0'}
          </div>
          <div className="text-sm text-gray-400">Avg/Day</div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <CreditCard className="h-5 w-5 text-yellow-400" />
          </div>
          <div className="text-xl font-bold text-yellow-300">
            ₹{usageData?.totalSpent || 0}
          </div>
          <div className="text-sm text-gray-400">Total Spent</div>
        </div>
      </div>

      {/* Daily Usage Chart */}
      {usageData?.dailyStats && usageData.dailyStats.length > 0 && (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <h4 className="font-medium mb-4 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-purple-400" />
            Daily Usage
          </h4>
          <div className="space-y-2">
            {usageData.dailyStats.slice(-10).map((day, index) => {
              const maxCredits = Math.max(...usageData.dailyStats.map(d => d.creditsUsed));
              const width = maxCredits > 0 ? (day.creditsUsed / maxCredits) * 100 : 0;
              
              return (
                <div key={day.date} className="flex items-center gap-3">
                  <div className="w-16 text-xs text-gray-400">
                    {formatDate(day.date)}
                  </div>
                  <div className="flex-1 bg-gray-700 rounded-full h-2 relative">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                  <div className="w-12 text-xs text-gray-300 text-right">
                    {day.creditsUsed}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {usageData?.recentUsage && usageData.recentUsage.length > 0 && (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <h4 className="font-medium mb-4 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-purple-400" />
            Recent Activity
          </h4>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {usageData.recentUsage.map((usage) => (
              <div key={usage.id} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-600 rounded-lg">
                    <ImageIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">
                      {usage.inputCount} thumbnail{usage.inputCount > 1 ? 's' : ''} generated
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(usage.createdAt).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-purple-300">
                    -{usage.creditsUsed} credits
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Usage Insights */}
      <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg p-4 border border-purple-500/20">
        <h4 className="font-medium mb-3 flex items-center gap-2 text-purple-300">
          <Eye className="h-4 w-4" />
          Usage Insights
        </h4>
        <div className="space-y-2 text-sm">
          {usageData?.totalCreditsUsed > 0 ? (
            <>
              <p className="text-gray-300">
                • You've generated <span className="font-medium text-purple-300">{usageData.totalGenerated}</span> thumbnails 
                using <span className="font-medium text-purple-300">{usageData.totalCreditsUsed}</span> credits
              </p>
              <p className="text-gray-300">
                • Average cost: <span className="font-medium text-purple-300">
                  {Math.round(usageData.totalCreditsUsed / usageData.totalGenerated)} credits per thumbnail
                </span>
              </p>
              {usageData.averagePerDay > 0 && (
                <p className="text-gray-300">
                  • You generate about <span className="font-medium text-purple-300">
                    {usageData.averagePerDay.toFixed(1)} credits worth
                  </span> of content per day
                </p>
              )}
            </>
          ) : (
            <p className="text-gray-300">
              No usage data available for the selected time range. Start generating thumbnails to see your usage statistics!
            </p>
          )}
        </div>
      </div>

      {/* Refresh Button */}
      <Button
        onClick={fetchUsageData}
        variant="outline"
        className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
      >
        <RefreshCw className="h-4 w-4 mr-2" />
        Refresh Data
      </Button>
    </div>
  );
};

export default CreditUsage;
