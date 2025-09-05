"use client";
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  CreditCard, 
  Calendar, 
  Check, 
  Clock, 
  X, 
  Download,
  ExternalLink,
  RefreshCw
} from 'lucide-react';

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/user/transactions');
      const data = await response.json();

      if (data.success) {
        setTransactions(data.data.transactions);
        setUserData(data.data.user);
      } else {
        setError('Failed to load transactions');
      }
    } catch (err) {
      console.error('Error fetching transactions:', err);
      setError('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <Check className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <X className="h-4 w-4 text-red-500" />;
      case 'created':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'success':
        return 'Completed';
      case 'failed':
        return 'Failed';
      case 'created':
        return 'Pending';
      default:
        return 'Unknown';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="h-6 w-6 animate-spin text-purple-500" />
          <span className="ml-2 text-gray-400">Loading transactions...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <div className="text-center py-8">
          <X className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-400 mb-4">{error}</p>
          <Button onClick={fetchTransactions} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* User Summary */}
      {userData && (
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Account Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">{userData.credits}</div>
              <div className="text-sm text-gray-400">Available Credits</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {userData.subscription?.plan ? userData.subscription.plan.charAt(0).toUpperCase() + userData.subscription.plan.slice(1) : 'Free'}
              </div>
              <div className="text-sm text-gray-400">Current Plan</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{transactions.length}</div>
              <div className="text-sm text-gray-400">Total Transactions</div>
            </div>
          </div>
        </div>
      )}

      {/* Transaction History */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Transaction History</h3>
          <Button onClick={fetchTransactions} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {transactions.length === 0 ? (
          <div className="text-center py-8">
            <CreditCard className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 mb-2">No transactions yet</p>
            <p className="text-sm text-gray-500">
              Your payment history will appear here once you make a purchase.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg border border-gray-600"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-600 rounded-lg">
                    <CreditCard className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(transaction.status)}
                      <span className="font-medium">
                        {getStatusText(transaction.status)}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400 mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(transaction.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-semibold text-lg">₹{transaction.amount}</div>
                  <div className="text-sm text-gray-400">
                    +{transaction.creditsBought} credits
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {transaction.razorpayPaymentId && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(transaction.razorpayPaymentId);
                        // You could add a toast notification here
                      }}
                      title="Copy Payment ID"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
