"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { XCircle, ArrowRight, RefreshCw, HelpCircle } from "lucide-react";
import Link from "next/link";

const PaymentErrorPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto text-center">
          {/* Error Icon */}
          <div className="mb-8">
            <div className="mx-auto w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
              <XCircle className="h-12 w-12 text-red-500" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Payment Failed</h1>
            <p className="text-muted-foreground text-lg">
              We couldn't process your payment. Please try again or contact support if the issue persists.
            </p>
          </div>

          {/* Common Issues */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 mb-8">
            <h2 className="font-semibold mb-4 flex items-center">
              <HelpCircle className="h-5 w-5 mr-2" />
              Common Issues
            </h2>
            <div className="space-y-2 text-sm text-left">
              <div className="flex items-start">
                <span className="text-gray-400 mr-3">•</span>
                <span>Insufficient funds in your account</span>
              </div>
              <div className="flex items-start">
                <span className="text-gray-400 mr-3">•</span>
                <span>Card expired or blocked</span>
              </div>
              <div className="flex items-start">
                <span className="text-gray-400 mr-3">•</span>
                <span>Network connectivity issues</span>
              </div>
              <div className="flex items-start">
                <span className="text-gray-400 mr-3">•</span>
                <span>Bank security restrictions</span>
              </div>
            </div>
          </div>

          {/* What to Try */}
          <div className="mb-8">
            <h3 className="font-semibold mb-4">What you can try:</h3>
            <div className="space-y-3 text-sm text-left">
              <div className="flex items-center">
                <RefreshCw className="h-4 w-4 text-blue-500 mr-3" />
                <span>Try a different payment method</span>
              </div>
              <div className="flex items-center">
                <RefreshCw className="h-4 w-4 text-green-500 mr-3" />
                <span>Check your card details</span>
              </div>
              <div className="flex items-center">
                <RefreshCw className="h-4 w-4 text-yellow-500 mr-3" />
                <span>Contact your bank</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Link href="/pricing">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Try Again
                <RefreshCw className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Continue with Free Plan
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Support */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400 mb-2">
              Still having trouble? We're here to help.
            </p>
            <Link 
              href="mailto:support@thumbnailgenerator.com" 
              className="text-purple-400 hover:text-purple-300 text-sm"
            >
              Contact Support
            </Link>
          </div>

          {/* Security Note */}
          <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <p className="text-xs text-blue-400">
              🔒 Your payment information is secure and encrypted. We never store your card details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentErrorPage;
