"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Check,
  X,
  Star,
  Zap,
  Crown,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Download,
  Cloud,
  Palette,
  Image,
  Share2,
  Users,
  Clock,
  Shield,
  Headphones,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState("monthly"); // "monthly" or "yearly"
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: "free",
      name: "Free",
      description: "Perfect for getting started",
      icon: <Sparkles className="h-6 w-6" />,
      price: {
        monthly: 0,
        yearly: 0,
      },
      popular: false,
      features: [
        "5 thumbnails per month",
        "Basic AI enhancement",
        "YouTube format (16:9)",
        "Standard quality export",
        "Community support",
        "Watermark included",
      ],
      limitations: [
        "No Shorts format (9:16)",
        "No bulk generation",
        "No cloud storage",
        "Limited customization",
        "No priority support",
      ],
      buttonText: "Start Free",
      buttonClass: "bg-gray-600 hover:bg-gray-700 text-white",
    },
    {
      id: "pro",
      name: "Pro",
      description: "Best for content creators",
      icon: <Zap className="h-6 w-6" />,
      price: {
        monthly: 19,
        yearly: 15, // $15/month when billed yearly ($180/year)
      },
      popular: true,
      features: [
        "100 thumbnails per month",
        "Advanced AI enhancement",
        "Both YouTube & Shorts formats",
        "High quality export (4K)",
        "Bulk generation (up to 10)",
        "Cloud storage (1GB)",
        "No watermarks",
        "Priority email support",
        "Custom prompts",
        "Share functionality",
      ],
      limitations: [],
      buttonText: "Start Pro Trial",
      buttonClass: "bg-purple-600 hover:bg-purple-700 text-white",
    },
    {
      id: "premium",
      name: "Premium",
      description: "For professional creators & teams",
      icon: <Crown className="h-6 w-6" />,
      price: {
        monthly: 49,
        yearly: 39, // $39/month when billed yearly ($468/year)
      },
      popular: false,
      features: [
        "Unlimited thumbnails",
        "Premium AI models",
        "All formats & variants",
        "8K quality export",
        "Unlimited bulk generation",
        "Cloud storage (10GB)",
        "No watermarks",
        "24/7 priority support",
        "Custom prompts & styles",
        "Advanced sharing",
        "Team collaboration",
        "API access",
        "White-label options",
        "Custom branding",
      ],
      limitations: [],
      buttonText: "Go Premium",
      buttonClass: "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white",
    },
  ];

  const features = [
    {
      icon: <Image className="h-5 w-5" />,
      title: "AI-Powered Generation",
      description: "Create stunning thumbnails with advanced AI technology",
    },
    {
      icon: <Palette className="h-5 w-5" />,
      title: "Multiple Formats",
      description: "YouTube videos (16:9) and Shorts (9:16) formats",
    },
    {
      icon: <Download className="h-5 w-5" />,
      title: "High-Quality Export",
      description: "Download in various resolutions up to 8K",
    },
    {
      icon: <Cloud className="h-5 w-5" />,
      title: "Cloud Storage",
      description: "Save and access your thumbnails from anywhere",
    },
    {
      icon: <Share2 className="h-5 w-5" />,
      title: "Easy Sharing",
      description: "Share thumbnails directly with team members",
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Bulk Generation",
      description: "Create multiple variants at once",
    },
  ];

  const faqs = [
    {
      question: "Can I change my plan anytime?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact us for a full refund.",
    },
    {
      question: "What happens if I exceed my limit?",
      answer: "You'll be notified when you're close to your limit. You can upgrade your plan or purchase additional credits.",
    },
    {
      question: "Is there a free trial for paid plans?",
      answer: "Yes! Pro and Premium plans come with a 7-day free trial. No credit card required to start.",
    },
    {
      question: "Can I use generated thumbnails commercially?",
      answer: "Yes! All thumbnails generated with paid plans have full commercial usage rights.",
    },
  ];

  const savings = billingCycle === "yearly" ? 
    plans.map(plan => ({
      ...plan,
      savings: plan.price.monthly > 0 ? Math.round((1 - (plan.price.yearly / plan.price.monthly)) * 100) : 0
    })) : plans;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-12 pt-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6">
            Choose Your Plan
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create stunning thumbnails that get clicks. Start free and scale as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <div className="bg-muted rounded-lg p-1 flex">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-md transition-all ${
                  billingCycle === "monthly"
                    ? "bg-purple-600 text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-6 py-2 rounded-md transition-all ${
                  billingCycle === "yearly"
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Yearly
                <span className="ml-2 px-2 py-1 bg-green-600 text-white text-xs rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {savings.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border transition-all hover:scale-105 ${
                plan.popular
                  ? "border-purple-500 ring-2 ring-purple-500/20"
                  : "border-gray-700 hover:border-gray-600"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="flex items-center mb-6">
                <div className="p-3 bg-gray-700 rounded-lg mr-4">
                  {plan.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-gray-400">{plan.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold">
                    ${billingCycle === "yearly" ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-gray-400 ml-2">
                    /{billingCycle === "yearly" ? "month" : "month"}
                  </span>
                </div>
                {billingCycle === "yearly" && plan.savings > 0 && (
                  <p className="text-green-400 text-sm mt-1">
                    Save {plan.savings}% with yearly billing
                  </p>
                )}
                {billingCycle === "yearly" && plan.price.yearly > 0 && (
                  <p className="text-gray-400 text-sm">
                    Billed annually (${plan.price.yearly * 12})
                  </p>
                )}
              </div>

              <Button className={`w-full mb-6 ${plan.buttonClass}`}>
                {plan.buttonText}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-green-400 mb-3">What's included:</h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.limitations.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-400 mb-3">Limitations:</h4>
                    <ul className="space-y-2">
                      {plan.limitations.map((limitation, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <X className="h-4 w-4 text-gray-500 mr-3 flex-shrink-0" />
                          <span className="text-gray-500">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Everything you need to create professional thumbnails that drive engagement and boost your content performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <div className="p-3 bg-purple-600/20 rounded-lg w-fit mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl p-8 mb-20 border border-purple-500/20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Trusted by Creators Worldwide</h2>
            <p className="text-gray-300">Join thousands of content creators who are already using our platform</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">50K+</div>
              <div className="text-gray-400">Thumbnails Generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">10K+</div>
              <div className="text-gray-400">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">95%</div>
              <div className="text-gray-400">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
              <div className="text-gray-400">Support Available</div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Got questions? We've got answers.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700"
              >
                <h3 className="font-semibold mb-3 text-lg">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators and start generating amazing thumbnails today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg">
              Start Free Trial
              <Sparkles className="h-5 w-5 ml-2" />
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg">
              View Demo
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800/50 backdrop-blur-sm border-t border-gray-700 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2025 Thumbnail Generator. All rights reserved.
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
