import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

export function useUserData() {
  const { user, isLoaded } = useUser();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isLoaded || !user) {
      setLoading(false);
      return;
    }

    fetchUserData();
  }, [user, isLoaded]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      let response = await fetch('/api/user');
      
      // If user doesn't exist (404), create them
      if (response.status === 404) {
        console.log('User not found, creating new user...');
        response = await fetch('/api/user', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            email: user?.emailAddresses?.[0]?.emailAddress 
          }),
        });
      }
      
      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }
      
      const data = await response.json();
      setUserData(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching user data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateCredits = async (amount) => {
    try {
      const response = await fetch('/api/user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ creditsUsed: -amount }),
      });

      if (!response.ok) {
        throw new Error('Failed to update credits');
      }

      const updatedUser = await response.json();
      setUserData(updatedUser);
      return updatedUser;
    } catch (err) {
      console.error('Error updating credits:', err);
      throw err;
    }
  };

  const logUsage = async (imageId, inputCount, creditsUsed) => {
    try {
      const response = await fetch('/api/user/usage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageId, inputCount, creditsUsed }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to log usage');
      }

      const result = await response.json();
      
      // Update user data with new credit balance
      if (userData) {
        setUserData({
          ...userData,
          credits: result.remainingCredits,
        });
      }

      return result;
    } catch (err) {
      console.error('Error logging usage:', err);
      throw err;
    }
  };

  const getUsageStats = async (days = 30) => {
    try {
      const response = await fetch(`/api/user/usage?days=${days}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch usage stats');
      }
      
      return await response.json();
    } catch (err) {
      console.error('Error fetching usage stats:', err);
      throw err;
    }
  };

  return {
    userData,
    loading,
    error,
    fetchUserData,
    updateCredits,
    logUsage,
    getUsageStats,
  };
}
