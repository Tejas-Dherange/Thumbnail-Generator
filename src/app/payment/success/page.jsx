"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Download, Star } from "lucide-react";
import Link from "next/link";

const PaymentSuccessPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="mx-auto w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="h-12 w-12 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
            <p className="text-muted-foreground text-lg">
              Thank you for your purchase. Your subscription has been activated successfully.
            </p>
          </div>

          {/* Subscription Details */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 mb-8">
            <h2 className="font-semibold mb-4">Purchase Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Credits Purchased:</span>
                <span className="font-medium">Credits added to your account</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Thumbnails:</span>
                <span className="font-medium">Ready to create</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Credit Cost:</span>
                <span className="font-medium">30 credits per thumbnail</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Validity:</span>
                <span className="font-medium">Credits never expire</span>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div className="mb-8">
            <h3 className="font-semibold mb-4">What's Next?</h3>
            <div className="space-y-3 text-sm text-left">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-3" />
                <span>Start creating amazing thumbnails</span>
              </div>
              <div className="flex items-center">
                <Download className="h-4 w-4 text-blue-500 mr-3" />
                <span>Download in high quality (4K)</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-3" />
                <span>No watermarks on your thumbnails</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <Link href="/dashboard">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Go to Dashboard
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Start Creating Thumbnails
              </Button>
            </Link>
          </div>

          {/* Support */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400 mb-2">
              Need help? We're here for you.
            </p>
            <Link 
              href="mailto:support@thumbnailgenerator.com" 
              className="text-purple-400 hover:text-purple-300 text-sm"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
