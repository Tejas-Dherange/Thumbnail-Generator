"use client";
import React, { useState, useEffect } from 'react';
import { Coins, TrendingUp, TrendingDown, Activity } from 'lucide-react';

const CreditUsageWidget = () => {
  const [usageData, setUsageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuickStats = async () => {
      try {
        const response = await fetch('/api/user/usage?days=7');
        const data = await response.json();
        setUsageData(data);
      } catch (error) {
        console.error('Error fetching usage stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuickStats();
  }, []);

  if (loading || !usageData) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/2 mb-3"></div>
          <div className="h-8 bg-gray-700 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  const trend = usageData.dailyStats?.length > 1 ? 
    (usageData.dailyStats[usageData.dailyStats.length - 1]?.creditsUsed > 
     usageData.dailyStats[usageData.dailyStats.length - 2]?.creditsUsed) : null;

  return (
    <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-300 flex items-center gap-2">
          <Activity className="h-4 w-4 text-purple-400" />
          7-Day Usage
        </h3>
        {trend !== null && (
          trend ? 
            <TrendingUp className="h-4 w-4 text-green-400" /> :
            <TrendingDown className="h-4 w-4 text-red-400" />
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="text-xl font-bold text-purple-300">
            {usageData.totalCreditsUsed || 0}
          </div>
          <div className="text-xs text-gray-400">Credits Used</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-blue-300">
            {usageData.totalGenerated || 0}
          </div>
          <div className="text-xs text-gray-400">Thumbnails</div>
        </div>
      </div>

      {usageData.averagePerDay > 0 && (
        <div className="mt-3 text-center">
          <div className="text-sm text-gray-300">
            <span className="text-purple-400 font-medium">
              {usageData.averagePerDay.toFixed(1)}
            </span> credits/day avg
          </div>
        </div>
      )}
    </div>
  );
};

export default CreditUsageWidget;
