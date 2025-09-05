"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Sparkles,
  Zap,
  Download,
  Users,
  Star,
  Play,
  Eye,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { SignOutButton, SignUpButton, useUser } from "@clerk/nextjs";

export default function Home() {
  const { isSignedIn, user } = useUser();

  // Example thumbnail data - showcasing YouTube-specific features
  const exampleThumbnails = [
    
    {
      id: 1,
      title: "Tech channel - High Energy",
      category: "Technology • Horizontal + Vertical",
      format: "Both formats",
      image: "/thumbnails/image.png",
    },
    {
      id: 2,
      title: "Tech channel - High Energy",
      category: "Technology • Horizontal + Vertical",
      format: "Both formats",
      image: "/thumbnails/mythumb.png",
    },
    {
      id: 3,
      title: "Tech Review - Minimalist",
      category: "Technology • AI Enhanced",
      views: "3.1M",
      format: "Split screen",
      image: "/thumbnails/thumb3.png",
    },
    {
      id: 4,
      title: "Travel Vlog - Dramatic",
      category: "Travel • Shorts Ready",
      views: "950K",
      format: "9:16 vertical",
      image: "/thumbnails/thumb4.png",
    },
    {
      id: 5,
      title: "Fitness Tips - Motivational",
      category: "Health • Target Audience",
      views: "1.2M",
      format: "16:9 standard",
      image: "/thumbnails/thumb5.png",
    },
    {
      id: 6,
      title: "Business Guide - Clean",
      category: "Business • Professional",
      views: "750K",
      format: "Multi-format",
      image: "/thumbnails/thumb6.png",
    },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute top-1/2 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 right-1/4 w-60 h-60 bg-pink-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-8 py-20 lg:py-32 pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            {/* Animated Logo */}
            <div className="flex justify-center mb-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="relative bg-card border border-border p-6 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-500 hover:shadow-purple-500/25">
                  <Sparkles className="h-10 w-10 animate-pulse text-purple-400" />
                </div>
              </div>
            </div>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-6xl mb-6">
              <span className=" animate-fadeInUp">Create</span>{" "}
              <span
                className=" animate-fadeInUp"
                style={{ animationDelay: "0.2s" }}
              >
                <span className="pr-3">YouTube</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-purple-400 to-blue-600 animate-gradient-x">
                  Thumbnails
                </span>
              </span>
              <br />
              <span
                className="inline-block text-muted-foreground animate-fadeInUp"
                style={{ animationDelay: "0.6s" }}
              >
                That Get Clicks
              </span>
            </h1>

            <p
              className="mt-6 text-xl leading-8 text-muted-foreground max-w-3xl mx-auto animate-fadeInUp"
              style={{ animationDelay: "0.8s" }}
            >
              Upload your photo, answer a few questions about your video, and
              watch AI create professional thumbnails for YouTube, Shorts, and
              Reels. Choose photo placement, target audience, and download in
              any format.
            </p>

            <div
              className="mt-12 flex items-center justify-center gap-x-6 animate-fadeInUp"
              style={{ animationDelay: "1s" }}
            >
              {isSignedIn ? (
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 border-0"
                  >
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <SignUpButton>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 border-0"
                  >
                    Start Creating
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  </SignUpButton>
              )}
              <Button
                variant="outline"
                size="lg"
                className="border-border text-muted-foreground hover:bg-muted hover:text-foreground px-8 py-4 text-lg rounded-xl backdrop-blur-sm"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            <div
              className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground animate-fadeInUp"
              style={{ animationDelay: "1.2s" }}
            >
              <div className="flex items-center gap-2 bg-muted/30 px-4 py-2 rounded-full backdrop-blur-sm">
                <Star className="h-4 w-4 fill-current text-yellow-400" />
                <span>Free to start</span>
              </div>
              <div className="flex items-center gap-2 bg-muted/30 px-4 py-2 rounded-full backdrop-blur-sm">
                <Zap className="h-4 w-4 text-blue-400" />
                <span>Instant generation</span>
              </div>
              <div className="flex items-center gap-2 bg-muted/30 px-4 py-2 rounded-full backdrop-blur-sm">
                <Download className="h-4 w-4 text-green-400" />
                <span>HD downloads</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Example Thumbnails Showcase */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                AI-Generated Examples
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our AI can create for your content
            </p>
          </div>

          {/* Thumbnail Grid with Animations */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {exampleThumbnails.map((thumbnail, index) => (
              <div
                key={thumbnail.id}
                className="group relative bg-card rounded-2xl overflow-hidden shadow-2xl hover:shadow-purple-500/20 transform hover:scale-105 transition-all duration-500 border border-border"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Thumbnail Image */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={thumbnail.image}
                    alt={thumbnail.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Eye className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Thumbnails Section */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-8">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Featured Vertical Formats
              </span>
            </h3>
            <div className="flex justify-center gap-8 flex-wrap">
              {/* First Featured Thumbnail */}
              <div className="group relative bg-card rounded-2xl overflow-hidden shadow-2xl hover:shadow-purple-500/20 transform hover:scale-105 transition-all duration-500 border border-border max-w-sm w-full">
                {/* 9:16 Aspect Ratio Container */}
                <div className="relative w-full" style={{ aspectRatio: '9/16' }}>
                  <Image
                    src="/thumbnails/thumb7.png"
                    alt="YouTube Tutorial - Comprehensive"
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 468px) 40vw, 272px"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Eye className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-sm font-semibold text-white mb-1">Education Tutorial</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="bg-red-600/20 text-red-300 px-2 py-1 rounded-full border border-red-500/30">
                      9:16 Format
                    </span>
                  </div>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
              </div>

              {/* Second Featured Thumbnail */}

              
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Everything you need to create
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                amazing thumbnails
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Powerful AI technology meets intuitive design tools
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "YouTube-Optimized AI",
                description:
                  "Advanced AI creates thumbnails specifically designed for YouTube success with questionnaire-driven prompts.",
                gradient: "from-red-600 to-pink-600",
              },
              {
                icon: Zap,
                title: "Multiple Formats",
                description:
                  "Generate both horizontal (YouTube) and vertical (Shorts/Reels) thumbnails simultaneously.",
                gradient: "from-blue-600 to-cyan-600",
              },
              {
                icon: Download,
                title: "Smart Placement",
                description:
                  "Choose exactly where your photo appears: left, right, center, background, or split-screen layout.",
                gradient: "from-green-600 to-teal-600",
              },
              {
                icon: Users,
                title: "Audience Targeting",
                description:
                  "Tailored designs for different age groups and video types (gaming, tutorials, vlogs, reviews).",
                gradient: "from-purple-600 to-indigo-600",
              },
              {
                icon: Eye,
                title: "Mood & Style Control",
                description:
                  "6 different moods from exciting to minimalist, ensuring your thumbnail matches your content vibe.",
                gradient: "from-orange-600 to-red-600",
              },
              {
                icon: TrendingUp,
                title: "ZIP Downloads",
                description:
                  "Download individual thumbnails or get all formats in a convenient ZIP file for easy sharing.",
                gradient: "from-cyan-600 to-blue-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-card backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-border hover:border-purple-500/30 transition-all duration-500 hover:shadow-purple-500/20 transform hover:scale-105"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`,
                }}
              >
                <div
                  className={`bg-gradient-to-r ${feature.gradient} rounded-xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-purple-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-blue-900/10"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-16">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Trusted by creators worldwide
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: "50K+", label: "YouTube Thumbnails" },
                { number: "2.5x", label: "Average CTR Boost" },
                { number: "Both", label: "Horizontal + Vertical" },
                { number: "10s", label: "Generation Time" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="group bg-card backdrop-blur-sm p-8 rounded-2xl border border-border hover:border-purple-500/30 transition-all duration-500"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <div className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center bg-card backdrop-blur-sm p-16 rounded-3xl border border-border shadow-2xl">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Ready to create
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                amazing thumbnails?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands of content creators who are already using our
              AI-powered thumbnail generator to boost their engagement and grow
              their audience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isSignedIn ? (
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300"
                  >
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <Link href="/sign-up">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300"
                  >
                    Get Started for Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              )}
              <Link href="/pricing">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-border text-muted-foreground hover:bg-muted hover:text-foreground px-8 py-4 text-lg rounded-xl backdrop-blur-sm"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 rounded-xl">
                  <Sparkles className="h-6 w-6" />
                </div>
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  ThumbnailAI
                </span>
              </div>
              <p className="text-muted-foreground max-w-md">
                The fastest way to create professional thumbnails for your
                content. Powered by advanced AI technology.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Product</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    API
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    Templates
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-purple-400 transition-colors"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 ThumbnailAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
