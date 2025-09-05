"use client";
import React, { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { X, CreditCard, Lock } from 'lucide-react';

const RazorpayPayment = ({ plan, onClose, onSuccess }) => {
  const { user, isLoaded } = useUser();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!isLoaded || !user) {
      alert('Please login to continue');
      return;
    }

    setLoading(true);

    try {
      // Create order on backend
      console.log('Creating payment order for plan:', plan);
      console.log('Sending amount:', plan.totalAmount);
      
      const orderRes = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          planId: plan.id,
          amount: plan.totalAmount, // Total amount for the credit pack
        }),
      });

      const orderData = await orderRes.json();

      console.log('Order response:', orderData);

      if (!orderData.success) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      // Load Razorpay script
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: orderData.order.amount, // This is already in paisa from backend
          currency: 'INR',
          name: 'Thumbnail Generator',
          description: `${plan.name} - ${plan.credits[plan.billingCycle === "yearly" ? "yearly" : "monthly"]} Credits`,
          order_id: orderData.order.id,
          handler: async function (response) {
            try {
              // Verify payment on backend
              const verifyRes = await fetch('/api/payment/verify', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              });

              const verifyData = await verifyRes.json();

              if (verifyData.success) {
                // Redirect to success page
                window.location.href = '/payment/success';
              } else {
                throw new Error('Payment verification failed');
              }
            } catch (error) {
              console.error('Payment verification error:', error);
              // Redirect to error page
              window.location.href = '/payment/error';
            }
          },
          modal: {
            ondismiss: function() {
              setLoading(false);
              onClose();
            }
          },
          prefill: {
            name: user?.fullName || '',
            email: user?.primaryEmailAddress?.emailAddress || '',
          },
          theme: {
            color: '#7c3aed',
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        setLoading(false);
      };

      script.onerror = () => {
        alert('Failed to load payment gateway. Please try again.');
        setLoading(false);
      };

      document.body.appendChild(script);

    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-2xl p-8 max-w-md w-full mx-4 border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Complete Payment</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Plan Details */}
        <div className="bg-gray-800/50 rounded-xl p-6 mb-6 border border-gray-700">
          <div className="flex items-center mb-4">
            {plan.icon}
            <div className="ml-3">
              <h3 className="font-semibold text-lg">{plan.name} Plan</h3>
              <p className="text-gray-400 text-sm">{plan.description}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Credit Pack:</span>
              <span className="font-medium">{plan.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Credits:</span>
              <span className="font-medium">{plan.credits[plan.billingCycle === "yearly" ? "yearly" : "monthly"]} credits</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Generations:</span>
              <span className="font-medium">≈ {Math.floor(plan.credits[plan.billingCycle === "yearly" ? "yearly" : "monthly"] / 30)} generations</span>
            </div>
            <div className="flex justify-between border-t border-gray-700 pt-3">
              <span className="text-gray-400">Total Amount:</span>
              <span className="font-bold text-lg">₹{plan.totalAmount}</span>
            </div>
            <p className="text-xs text-gray-400 text-center">
              1 ₹ = 1 Credit | 30 Credits = 1 Generation
            </p>
          </div>
        </div>

        {/* Security Info */}
        <div className="flex items-center mb-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
          <Lock className="h-5 w-5 text-blue-400 mr-3" />
          <div>
            <p className="text-sm text-blue-400 font-medium">Secure Payment</p>
            <p className="text-xs text-blue-300">Your payment is protected by Razorpay</p>
          </div>
        </div>

        {/* Payment Button */}
        <Button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg"
        >
          {loading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Processing...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <CreditCard className="h-5 w-5 mr-2" />
              Pay ₹{plan.totalAmount}
            </div>
          )}
        </Button>

        {/* Payment Methods */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-400 mb-2">Powered by Razorpay</p>
          <div className="flex justify-center space-x-4 text-xs text-gray-500">
            <span>Cards</span>
            <span>•</span>
            <span>UPI</span>
            <span>•</span>
            <span>Net Banking</span>
            <span>•</span>
            <span>Wallets</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RazorpayPayment;
