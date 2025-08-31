"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Sparkles, 
  Zap, 
  Download, 
  Palette, 
  Image, 
  Monitor, 
  Smartphone, 
  Cloud, 
  Share2,
  Crown,
  Settings,
  BarChart3,
  Layers
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "AI-Powered Generation",
      description: "Advanced AI models create stunning thumbnails automatically from your content",
      details: [
        "Gemini 2.5 Flash for image analysis",
        "OpenAI GPT-4 for prompt enhancement",
        "Smart text placement and sizing",
        "Automatic color scheme optimization"
      ]
    },
    {
      icon: <Monitor className="h-6 w-6" />,
      title: "YouTube Format (16:9)",
      description: "Perfect thumbnails for regular YouTube videos with optimal dimensions",
      details: [
        "1920x1080 resolution",
        "Eye-catching designs",
        "Title text integration",
        "Viewer engagement optimization"
      ]
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Shorts Format (9:16)",
      description: "Vertical thumbnails optimized for YouTube Shorts and mobile viewing",
      details: [
        "1080x1920 resolution",
        "Mobile-first design",
        "Vertical text layouts",
        "Short-form content optimization"
      ]
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Multiple Variants",
      description: "Generate multiple thumbnail options to choose the best performing one",
      details: [
        "Up to 10 variants per generation",
        "Different styles and layouts",
        "A/B testing ready",
        "Performance optimization"
      ]
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "Style Customization",
      description: "Choose from various styles to match your brand and content type",
      details: [
        "Gaming, Tech, Food, Travel themes",
        "Custom color schemes",
        "Brand consistency",
        "Mood and audience targeting"
      ]
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      title: "Cloud Storage",
      description: "Save and access your thumbnails from anywhere with cloud integration",
      details: [
        "Cloudinary integration",
        "Automatic backups",
        "Cross-device access",
        "Team collaboration"
      ]
    },
    {
      icon: <Share2 className="h-6 w-6" />,
      title: "Easy Sharing",
      description: "Share thumbnails instantly with team members or on social media",
      details: [
        "One-click sharing",
        "Public share links",
        "Social media integration",
        "Team collaboration tools"
      ]
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: "High-Quality Export",
      description: "Download thumbnails in various formats and resolutions",
      details: [
        "Multiple file formats",
        "Up to 8K resolution",
        "Bulk download options",
        "ZIP file generation"
      ]
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Performance Analytics",
      description: "Track thumbnail performance and optimize for better engagement",
      details: [
        "Click-through rate tracking",
        "A/B testing results",
        "Performance insights",
        "Optimization recommendations"
      ]
    }
  ];

  const plans = [
    {
      name: "Free",
      features: ["5 thumbnails/month", "YouTube format only", "Basic quality", "Watermarks included"]
    },
    {
      name: "Pro",
      features: ["100 thumbnails/month", "Both formats", "High quality", "No watermarks", "Cloud storage"]
    },
    {
      name: "Premium",
      features: ["Unlimited thumbnails", "All features", "8K quality", "API access", "Team collaboration"]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-12 pt-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6">
            Powerful Features
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Everything you need to create professional thumbnails that drive engagement and boost your content performance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card backdrop-blur-sm rounded-xl p-6 border border-border hover:border-muted-foreground transition-all hover:scale-105"
            >
              <div className="p-3 bg-purple-600/20 rounded-lg w-fit mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 mb-4">{feature.description}</p>
              <ul className="space-y-2">
                {feature.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 flex-shrink-0"></div>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Feature Comparison</h2>
            <p className="text-gray-400">See what's included in each plan</p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700/50">
                  <tr>
                    <th className="text-left p-6 font-semibold">Features</th>
                    {plans.map((plan, index) => (
                      <th key={index} className="text-center p-6 font-semibold">
                        <div className="flex items-center justify-center gap-2">
                          {plan.name === 'Premium' && <Crown className="h-4 w-4 text-yellow-400" />}
                          {plan.name}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {features.slice(0, 6).map((feature, index) => (
                    <tr key={index} className="border-t border-gray-700">
                      <td className="p-6 font-medium">{feature.title}</td>
                      <td className="p-6 text-center">
                        {index < 2 ? (
                          <div className="w-5 h-5 bg-green-500 rounded-full mx-auto"></div>
                        ) : (
                          <div className="w-5 h-5 bg-gray-600 rounded-full mx-auto"></div>
                        )}
                      </td>
                      <td className="p-6 text-center">
                        <div className="w-5 h-5 bg-green-500 rounded-full mx-auto"></div>
                      </td>
                      <td className="p-6 text-center">
                        <div className="w-5 h-5 bg-green-500 rounded-full mx-auto"></div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Amazing Thumbnails?</h2>
          <p className="text-xl mb-8 opacity-90">
            Start with our free plan and upgrade as you grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Start Creating
                <Sparkles className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg">
                View Pricing
                <Crown className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800/50 backdrop-blur-sm border-t border-gray-700 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2025 ThumbnailAI. All rights reserved.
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
}
