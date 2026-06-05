"use client";

import Image from "next/image";
import Link from "next/link";
import { SignUpButton, useUser } from "@clerk/nextjs";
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
  Layers,
  Move,
  Palette,
  FileArchive,
  Rocket,
  Clapperboard,
} from "lucide-react";

/* ─── Brand colour tokens (matches globals.css) ─── */
const GOLD   = "oklch(0.879 0.169 91.605)";
const AMBER  = "oklch(0.828 0.189 84.429)";
const ORANGE = "oklch(0.769 0.188 70.08)";
const DEEP   = "oklch(0.681 0.162 75.834)";
const DARK   = "#0a0805";
const SURFACE = "oklch(0.205 0 0)";
const MUTED  = "#a1a1a1";

export default function Home() {
  const { isSignedIn } = useUser();

  const exampleThumbnails = [
    { id: 1, title: "Tech channel – High Energy",   category: "Technology • Horizontal + Vertical", image: "/thumbnails/image.png"   },
    { id: 2, title: "Tech channel – High Energy",   category: "Technology • Horizontal + Vertical", image: "/thumbnails/mythumb.png" },
    { id: 3, title: "Tech Review – Minimalist",      category: "Technology • AI Enhanced",           image: "/thumbnails/thumb3.png" },
    { id: 4, title: "Travel Vlog – Dramatic",        category: "Travel • Shorts Ready",              image: "/thumbnails/thumb4.png" },
    { id: 5, title: "Fitness Tips – Motivational",   category: "Health • Target Audience",           image: "/thumbnails/thumb5.png" },
    { id: 6, title: "Business Guide – Clean",        category: "Business • Professional",            image: "/thumbnails/thumb6.png" },
  ];

  const features = [
    { icon: Sparkles,    title: "YouTube-Optimized AI",  desc: "Advanced AI crafts thumbnails engineered for YouTube success with questionnaire-driven prompts.",                       gradient: `from-[${GOLD}] to-[${DEEP}]`  },
    { icon: Layers,      title: "Multiple Formats",       desc: "Generate both horizontal (YouTube) and vertical (Shorts/Reels) thumbnails simultaneously.",                             gradient: `from-[${AMBER}] to-[${DEEP}]` },
    { icon: Move,        title: "Smart Placement",        desc: "Choose exactly where your photo appears: left, right, center, background or split-screen.",                              gradient: `from-[${GOLD}] to-[${AMBER}]`  },
    { icon: Users,       title: "Audience Targeting",     desc: "Tailored designs for different age groups and video types — gaming, tutorials, vlogs, reviews.",                         gradient: `from-[${DEEP}] to-[${GOLD}]`  },
    { icon: Palette,     title: "Mood & Style Control",   desc: "Six distinct moods from exciting to minimalist, ensuring your thumbnail matches your vibe.",                             gradient: `from-[${AMBER}] to-[${GOLD}]`  },
    { icon: FileArchive, title: "ZIP Downloads",          desc: "Download individual thumbnails or grab every format in a single convenient ZIP file.",                                    gradient: `from-[${DEEP}] to-[${AMBER}]` },
  ];

  const stats = [
    { number: "50K+", label: "Thumbnails created"  },
    { number: "2.5x", label: "Average CTR boost"   },
    { number: "10s",  label: "Generation time"     },
    { number: "4.9",  label: "Creator rating"      },
  ];

  return (
    <main
      className="min-h-screen overflow-hidden"
      style={{ background: DARK, color: "#f5f5f5" }}
    >
      {/* ══════════ HERO ══════════ */}
      <section className="relative px-6 lg:px-8 pt-24 pb-20 overflow-hidden">
        {/* Ambient orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="size-[28rem] blur-[120px] animate-pulse rounded-full absolute -right-32 -top-40"
            style={{ background: `${ORANGE}/25` }} />
          <div className="size-[26rem] blur-[120px] animate-pulse rounded-full absolute -left-40 top-1/3"
            style={{ background: `${AMBER}/20` }} />
          <div className="size-80 blur-[120px] animate-pulse rounded-full absolute bottom-10 right-1/3"
            style={{ background: `${GOLD}/15` }} />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          {/* Badge */}
          <div
            className="inline-flex backdrop-blur rounded-full text-sm mb-8 px-4 py-2 items-center gap-2"
            style={{
              background: `${SURFACE}/60`,
              border: `1px solid ${GOLD}/18`,
              color: MUTED,
            }}
          >
            <span className="relative flex size-2">
              <span className="inline-flex animate-ping rounded-full absolute w-full h-full opacity-75"
                style={{ background: GOLD }} />
              <span className="relative inline-flex size-2 rounded-full" style={{ background: GOLD }} />
            </span>
            AI-Powered Thumbnail Studio · v2.0 just dropped
          </div>

          {/* Headline */}
          <h1 className="max-w-4xl font-bold text-5xl sm:text-6xl leading-tight tracking-tight mx-auto mb-6">
            Create scroll-stopping{" "}
            <span
              className="text-transparent bg-clip-text animate-gradient-x"
              style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${AMBER}, ${DEEP})` }}
            >
              YouTube thumbnails
            </span>{" "}
            <span style={{ color: MUTED }}>that actually get clicks</span>
          </h1>

          <p className="max-w-2xl text-lg leading-8 mx-auto mb-10" style={{ color: MUTED }}>
            Upload your photo, answer a few questions about your video, and watch AI
            create professional thumbnails for YouTube, Shorts, and Reels.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {isSignedIn ? (
              <Link href="/dashboard">
                <Button
                  className="group shadow-xl rounded-xl font-semibold text-base px-8 py-6 transition-all duration-300 hover:scale-105"
                  style={{
                    background: `linear-gradient(to right, ${GOLD}, ${DEEP})`,
                    color: DARK,
                    boxShadow: `0 20px 40px ${ORANGE}/30`,
                  }}
                >
                  Go to Dashboard <ArrowRight className="size-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            ) : (
              <SignUpButton>
                <Button
                  className="group shadow-xl rounded-xl font-semibold text-base px-8 py-6 transition-all duration-300 hover:scale-105"
                  style={{
                    background: `linear-gradient(to right, ${GOLD}, ${DEEP})`,
                    color: DARK,
                    boxShadow: `0 20px 40px ${ORANGE}/30`,
                  }}
                >
                  Start Creating Free <ArrowRight className="size-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </SignUpButton>
            )}
            <Button
              variant="outline"
              className="rounded-xl backdrop-blur text-base px-8 py-6 transition-colors"
              style={{
                background: `${SURFACE}/40`,
                border: `1px solid ${GOLD}/20`,
                color: "#f5f5f5",
              }}
            >
              <Play className="size-5 mr-2" style={{ color: GOLD }} />
              Watch Demo
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3 text-sm" style={{ color: MUTED }}>
            {[
              { icon: Star,     label: "Free to start",         color: GOLD   },
              { icon: Zap,      label: "10-second generation",  color: AMBER  },
              { icon: Download, label: "HD downloads",          color: DEEP   },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-full px-4 py-2 backdrop-blur"
                style={{ background: `${SURFACE}/50`, border: `1px solid ${GOLD}/12` }}
              >
                <Icon className="size-4" style={{ color }} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ HERO SHOWCASE GRID ══════════ */}
      <section className="relative max-w-7xl mx-auto px-6 lg:px-8 pb-16">
        <div className="relative max-w-5xl mx-auto">
          <div
            className="blur-2xl rounded-3xl absolute -inset-4"
            style={{ background: `linear-gradient(to right, ${GOLD}/30, ${AMBER}/30, ${DEEP}/30)` }}
          />
          <div
            className="relative grid grid-cols-3 shadow-2xl backdrop-blur rounded-3xl p-4 gap-4"
            style={{ background: `${SURFACE}/70`, border: `1px solid ${GOLD}/12` }}
          >
            <div className="col-span-2 relative rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1726409724841-016b6f4f8b1b?w=800&q=80"
                alt="Gaming thumbnail"
                className="aspect-video object-cover w-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute left-4 bottom-4">
                <span
                  className="text-xs rounded-full px-3 py-1 font-medium"
                  style={{ background: `${GOLD}/20`, border: `1px solid ${GOLD}/40`, color: "#f5f5f5" }}
                >
                  16:9 · Gaming
                </span>
                <h3 className="font-bold text-lg mt-2">EPIC Boss Fight Finale</h3>
              </div>
              <div
                className="absolute right-4 top-4 text-xs flex items-center gap-1 rounded-full px-3 py-1 backdrop-blur"
                style={{ background: `${DARK}/70` }}
              >
                <Eye className="size-3.5" style={{ color: GOLD }} /> 4.2M
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { src: "https://images.unsplash.com/photo-1642860552637-8164f7777edf?w=400&q=80", label: "Tech Review" },
                { src: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=400&q=80", label: "Travel Vlog" },
              ].map(({ src, label }) => (
                <div key={label} className="relative rounded-2xl flex-1 overflow-hidden group">
                  <img src={src} alt={label} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span
                    className="absolute left-3 bottom-3 text-[10px] rounded-full px-2.5 py-1 backdrop-blur"
                    style={{ background: `${DARK}/70` }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ TRUSTED BY ══════════ */}
      <section
        className="border-y py-8"
        style={{ background: `${SURFACE}/30`, borderColor: `${GOLD}/10` }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-12 gap-y-4 text-sm" style={{ color: MUTED }}>
          <span className="font-medium uppercase tracking-widest" style={{ color: "rgba(245,245,245,0.7)" }}>
            Trusted by 50,000+ creators
          </span>
          {[
            { icon: Sparkles,    label: "YouTube", color: GOLD  },
            { icon: Play,        label: "Reels",   color: AMBER },
            { icon: Layers,      label: "Twitch",  color: DEEP  },
            { icon: Clapperboard,label: "Shorts",  color: GOLD  },
          ].map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="size-5" style={{ color }} /> {label}
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section id="features" className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="max-w-2xl text-center mx-auto mb-16">
          <span className="font-semibold uppercase text-sm tracking-widest" style={{ color: GOLD }}>
            Features
          </span>
          <h2 className="font-bold text-4xl tracking-tight mt-3">
            Everything you need to{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
            >
              create amazing thumbnails
            </span>
          </h2>
          <p className="text-lg mt-4" style={{ color: MUTED }}>
            Powerful AI technology meets intuitive design tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="group rounded-2xl p-6 transition-all duration-500 hover:scale-[1.02]"
              style={{
                background: SURFACE,
                border: `1px solid ${GOLD}/10`,
              }}
            >
              <div
                className="grid size-12 rounded-xl justify-items-center items-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `linear-gradient(135deg, ${GOLD}, ${DEEP})` }}
              >
                <Icon className="size-6" style={{ color: DARK }} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-sm leading-6" style={{ color: MUTED }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ SHOWCASE ══════════ */}
      <section id="showcase" className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="max-w-2xl text-center mx-auto mb-12">
          <span className="font-semibold uppercase text-sm tracking-widest" style={{ color: GOLD }}>
            Showcase
          </span>
          <h2 className="font-bold text-4xl tracking-tight mt-3">AI-generated examples</h2>
          <p className="text-lg mt-4" style={{ color: MUTED }}>See what our AI can create for your content.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {exampleThumbnails.map((thumb, index) => (
            <div
              key={thumb.id}
              className="group relative rounded-2xl overflow-hidden shadow-2xl border transition-all duration-500 hover:scale-[1.03]"
              style={{
                background: SURFACE,
                borderColor: `${GOLD}/10`,
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={thumb.image}
                  alt={thumb.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: `linear-gradient(to top, ${GOLD}/20, ${DEEP}/20)` }}
                >
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="size-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="font-semibold text-sm">{thumb.title}</p>
                <p className="text-xs mt-1" style={{ color: MUTED }}>{thumb.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* vertical format card */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-8">
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
            >
              Featured Vertical Formats
            </span>
          </h3>
          <div className="flex justify-center gap-8 flex-wrap">
            <div
              className="group relative rounded-2xl overflow-hidden shadow-2xl border max-w-xs w-full transition-all duration-500 hover:scale-[1.03]"
              style={{ background: SURFACE, borderColor: `${GOLD}/10` }}
            >
              <div className="relative w-full" style={{ aspectRatio: "9/16" }}>
                <Image
                  src="/thumbnails/thumb7.png"
                  alt="Education Tutorial"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: `linear-gradient(to top, ${GOLD}/20, ${DEEP}/20)` }}
                >
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <Eye className="size-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="font-semibold text-sm">Education Tutorial</p>
                <span
                  className="text-xs rounded-full px-2.5 py-1 mt-1 inline-block"
                  style={{ background: `${DEEP}/20`, border: `1px solid ${DEEP}/40`, color: "#f5f5f5" }}
                >
                  9:16 Format
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div
          className="relative rounded-3xl p-12 overflow-hidden"
          style={{ background: SURFACE, border: `1px solid ${GOLD}/12` }}
        >
          <div
            className="pointer-events-none size-72 blur-3xl rounded-full absolute -right-20 -top-20"
            style={{ background: `${GOLD}/15` }}
          />
          <div className="relative grid grid-cols-2 md:grid-cols-4 text-center gap-8">
            {stats.map(({ number, label }) => (
              <div key={label} className="group">
                <div
                  className="font-bold text-5xl text-transparent bg-clip-text"
                  style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
                >
                  {number}
                </div>
                <p className="text-sm mt-2" style={{ color: MUTED }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-24">
        <div
          className="relative text-center rounded-3xl p-16 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${GOLD}/15, ${SURFACE}, ${DEEP}/15)`,
            border: `1px solid ${GOLD}/30`,
          }}
        >
          <div className="pointer-events-none absolute inset-0"
            style={{ background: `repeating-linear-gradient(to right, ${GOLD}/4 0, ${GOLD}/4 1px, transparent 1px, transparent 40px), repeating-linear-gradient(to bottom, ${GOLD}/4 0, ${GOLD}/4 1px, transparent 1px, transparent 40px)` }}
          />
          <div className="relative">
            <div
              className="grid size-14 rounded-2xl mx-auto mb-6 justify-items-center items-center shadow-xl"
              style={{
                background: `linear-gradient(135deg, ${GOLD}, ${DEEP})`,
                boxShadow: `0 20px 40px ${ORANGE}/40`,
              }}
            >
              <Rocket className="size-7" style={{ color: DARK }} />
            </div>
            <h2 className="font-bold text-4xl tracking-tight">
              Ready to create{" "}
              <span
                className="block text-transparent bg-clip-text"
                style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
              >
                scroll-stopping thumbnails?
              </span>
            </h2>
            <p className="max-w-xl text-lg mx-auto mt-4" style={{ color: MUTED }}>
              Join thousands of creators using VibeThumb to boost engagement and grow
              their audience — start completely free.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              {isSignedIn ? (
                <Link href="/dashboard">
                  <Button
                    className="group shadow-xl rounded-xl font-semibold text-base px-8 py-6 transition-all duration-300 hover:scale-105"
                    style={{
                      background: `linear-gradient(to right, ${GOLD}, ${DEEP})`,
                      color: DARK,
                      boxShadow: `0 20px 40px ${ORANGE}/30`,
                    }}
                  >
                    Go to Dashboard <ArrowRight className="size-5 ml-2" />
                  </Button>
                </Link>
              ) : (
                <Link href="/sign-up">
                  <Button
                    className="group shadow-xl rounded-xl font-semibold text-base px-8 py-6 transition-all duration-300 hover:scale-105"
                    style={{
                      background: `linear-gradient(to right, ${GOLD}, ${DEEP})`,
                      color: DARK,
                      boxShadow: `0 20px 40px ${ORANGE}/30`,
                    }}
                  >
                    Get Started for Free <ArrowRight className="size-5 ml-2" />
                  </Button>
                </Link>
              )}
              <Link href="/pricing">
                <Button
                  variant="outline"
                  className="rounded-xl backdrop-blur text-base px-8 py-6"
                  style={{
                    background: `${SURFACE}/40`,
                    border: `1px solid ${GOLD}/20`,
                    color: "#f5f5f5",
                  }}
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer style={{ background: SURFACE, borderTop: `1px solid ${GOLD}/10` }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="grid size-9 rounded-xl justify-items-center items-center"
                  style={{ background: `linear-gradient(135deg, ${GOLD}, ${DEEP})` }}
                >
                  <Sparkles className="size-5" style={{ color: DARK }} />
                </div>
                <span className="font-bold text-lg">
                  Vibe
                  <span
                    className="text-transparent bg-clip-text"
                    style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
                  >
                    Thumb
                  </span>
                </span>
              </div>
              <p className="max-w-sm text-sm leading-6" style={{ color: MUTED }}>
                The fastest way to create professional, click-worthy thumbnails for your
                content. Powered by advanced AI.
              </p>
            </div>

            {[
              {
                heading: "Product",
                links: ["Features", "Pricing", "API", "Templates"],
              },
              {
                heading: "Support",
                links: ["Help Center", "Contact", "Privacy", "Terms"],
              },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <h3 className="font-semibold text-sm mb-4">{heading}</h3>
                <ul className="space-y-2 text-sm" style={{ color: MUTED }}>
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="transition-colors hover:text-[oklch(0.879_0.169_91.605)]"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="text-center text-sm mt-10 pt-6 border-t"
            style={{ color: MUTED, borderColor: `${GOLD}/10` }}
          >
            © 2025 VibeThumb. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
