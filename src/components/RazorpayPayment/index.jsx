"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import { 
  Loader2, 
  CreditCard, 
  Shield, 
  CheckCircle, 
  XCircle,
  AlertCircle 
} from "lucide-react";

// Razorpay payment component
const RazorpayPayment = ({ 
  planId, 
  planName, 
  amount, 
  billingCycle, 
  onSuccess, 
  onError,
  disabled = false,
  children 
}) => {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    if (!user) {
      setError("Please sign in to continue");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Create order
      const orderResponse = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId,
          billingCycle,
          amount,
          currency: "INR",
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        throw new Error(orderData.error || "Failed to create order");
      }

      // Load Razorpay script
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      
      script.onload = () => {
        const options = {
          key: orderData.razorpayKeyId,
          amount: orderData.order.amount,
          currency: orderData.order.currency,
          name: "Thumbnail Generator",
          description: `${planName} Plan - ${billingCycle} billing`,
          order_id: orderData.order.id,
          prefill: {
            name: orderData.user.name,
            email: orderData.user.email,
          },
          theme: {
            color: "#8B5CF6", // Purple theme
          },
          modal: {
            ondismiss: () => {
              setLoading(false);
            },
          },
          handler: async (response) => {
            try {
              // Verify payment
              const verifyResponse = await fetch("/api/payment/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_signature: response.razorpay_signature,
                  planId,
                  billingCycle,
                  amount,
                }),
              });

              const verifyData = await verifyResponse.json();

              if (verifyData.success) {
                onSuccess?.(verifyData);
              } else {
                throw new Error(verifyData.error || "Payment verification failed");
              }
            } catch (verifyError) {
              console.error("Payment verification error:", verifyError);
              setError(verifyError.message || "Payment verification failed");
              onError?.(verifyError);
            } finally {
              setLoading(false);
            }
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      };

      script.onerror = () => {
        setError("Failed to load payment gateway");
        setLoading(false);
      };

      document.body.appendChild(script);

    } catch (error) {
      console.error("Payment error:", error);
      setError(error.message || "Payment failed");
      setLoading(false);
      onError?.(error);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400">
          <XCircle className="h-4 w-4 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}
      
      <Button
        onClick={handlePayment}
        disabled={loading || disabled}
        className="w-full relative"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <CreditCard className="h-4 w-4 mr-2" />
            {children || `Pay ₹${amount}`}
          </>
        )}
      </Button>

      <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
        <Shield className="h-3 w-3" />
        <span>Secured by Razorpay</span>
      </div>
    </div>
  );
};

export default RazorpayPayment;
