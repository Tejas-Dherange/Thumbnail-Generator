"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Sparkles, Users, Target, Award, Globe,
  Heart, Zap, Star, Mail, MapPin, Phone, User,
} from "lucide-react";

const GOLD  = "oklch(0.879 0.169 91.605)";
const AMBER = "oklch(0.828 0.189 84.429)";
const DEEP  = "oklch(0.681 0.162 75.834)";
const DARK  = "#0a0805";
const SURF  = "oklch(0.205 0 0)";
const MUTED = "#a1a1a1";

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl p-6 border backdrop-blur ${className}`}
    style={{ background: SURF, borderColor: `${GOLD}/12` }}
  >
    {children}
  </div>
);

const GradText = ({ children }) => (
  <span
    className="text-transparent bg-clip-text"
    style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
  >
    {children}
  </span>
);

const team = [
  { name: "Alex Chen",       role: "Founder & CEO",   bio: "Former YouTube creator with 2M+ subscribers. Built VibeThumb to solve the thumbnail creation problem." },
  { name: "Sarah Kim",       role: "Head of AI",      bio: "AI researcher with 10+ years experience. Specialized in computer vision and generative models." },
  { name: "Mike Rodriguez",  role: "Lead Designer",   bio: "Design expert who's created thumbnails for top YouTube channels and major brands." },
];

const stats = [
  { icon: Users,    number: "50K+", label: "Creators"             },
  { icon: Sparkles, number: "1M+",  label: "Thumbnails Generated" },
  { icon: Globe,    number: "150+", label: "Countries"            },
  { icon: Award,    number: "99%",  label: "Satisfaction Rate"    },
];

const values = [
  { icon: Target, title: "Creator-First", description: "Everything we build is designed with creators in mind, addressing real problems they face daily." },
  { icon: Zap,    title: "Innovation",    description: "We leverage cutting-edge AI technology to make thumbnail creation faster and more effective."    },
  { icon: Heart,  title: "Community",     description: "We believe in supporting the creator community and helping everyone succeed together."           },
  { icon: Award,  title: "Excellence",    description: "We're committed to delivering the highest quality thumbnails that drive real results."          },
];

export default function About() {
  return (
    <div className="min-h-screen" style={{ background: DARK, color: "#f5f5f5" }}>
      {/* Ambient orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="size-96 blur-[120px] animate-pulse rounded-full absolute -right-32 -top-32" style={{ background: `${GOLD}/15` }} />
        <div className="size-80 blur-[120px] animate-pulse rounded-full absolute -left-32 top-1/2"  style={{ background: `${AMBER}/10` }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">

        {/* Hero */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 rounded-full text-sm px-4 py-2 mb-6"
            style={{ background: `${GOLD}/10`, border: `1px solid ${GOLD}/20`, color: MUTED }}
          >
            <Sparkles className="size-4" style={{ color: GOLD }} /> About VibeThumb
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            <GradText>About VibeThumb</GradText>
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: MUTED }}>
            We're on a mission to help content creators succeed by making professional
            thumbnail creation accessible to everyone.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map(({ icon: Icon, number, label }) => (
            <Card key={label} className="text-center">
              <div className="grid size-12 rounded-xl justify-items-center items-center mx-auto mb-4" style={{ background: `linear-gradient(135deg, ${GOLD}, ${DEEP})` }}>
                <Icon className="size-6" style={{ color: DARK }} />
              </div>
              <div className="text-3xl font-bold mb-1 text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}>{number}</div>
              <div className="text-sm" style={{ color: MUTED }}>{label}</div>
            </Card>
          ))}
        </div>

        {/* Our Story */}
        <Card className="mb-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
            <div className="space-y-4 leading-relaxed" style={{ color: "#d4d4d4" }}>
              <p>VibeThumb was born from a simple frustration: spending hours creating thumbnails instead of focusing on content creation. Our founder, Alex Chen, was a successful YouTube creator who found himself spending more time on design than on what he loved most — creating videos.</p>
              <p>After struggling with expensive designers and complex design tools, Alex realized there had to be a better way. He teamed up with AI experts and designers to create a solution that would democratize professional thumbnail creation.</p>
              <p>Today, VibeThumb helps thousands of creators worldwide save time and create thumbnails that actually convert viewers into subscribers. We're proud to be part of the creator economy and to help amazing content reach the audiences it deserves.</p>
            </div>
          </div>
        </Card>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Values</h2>
            <p style={{ color: MUTED }}>The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <Card key={title}>
                <div className="grid size-11 rounded-xl justify-items-center items-center mb-4" style={{ background: `${GOLD}/15`, border: `1px solid ${GOLD}/25` }}>
                  <Icon className="size-5" style={{ color: GOLD }} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p style={{ color: MUTED }}>{description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Meet Our Team</h2>
            <p style={{ color: MUTED }}>The people behind VibeThumb</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map(({ name, role, bio }) => (
              <Card key={name} className="text-center">
                <div className="grid size-20 rounded-full justify-items-center items-center mx-auto mb-4" style={{ background: `linear-gradient(135deg, ${GOLD}, ${DEEP})` }}>
                  <User className="size-10" style={{ color: DARK }} />
                </div>
                <h3 className="text-xl font-semibold mb-1">{name}</h3>
                <p className="text-sm mb-3" style={{ color: GOLD }}>{role}</p>
                <p className="text-sm" style={{ color: MUTED }}>{bio}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact */}
        <Card className="mb-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Get in Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { icon: Mail,   text: "hello@vibethumb.com"  },
                    { icon: Phone,  text: "+1 (555) 123-4567"    },
                    { icon: MapPin, text: "San Francisco, CA"    },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3">
                      <Icon className="h-5 w-5" style={{ color: GOLD }} />
                      <span style={{ color: "#d4d4d4" }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Support</h3>
                <p className="mb-5" style={{ color: MUTED }}>Need help? Our support team is here to assist you with any questions or issues.</p>
                <Button
                  className="rounded-xl font-semibold px-6 py-3"
                  style={{ background: `linear-gradient(to right, ${GOLD}, ${DEEP})`, color: DARK }}
                >
                  Contact Support <Mail className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div
          className="text-center rounded-3xl p-14 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${GOLD}/15, ${SURF}, ${DEEP}/15)`, border: `1px solid ${GOLD}/30` }}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: `repeating-linear-gradient(to right, ${GOLD}/4 0, ${GOLD}/4 1px, transparent 1px, transparent 40px), repeating-linear-gradient(to bottom, ${GOLD}/4 0, ${GOLD}/4 1px, transparent 1px, transparent 40px)` }} />
          <div className="relative">
            <h2 className="text-3xl font-bold mb-4">Join Thousands of Creators</h2>
            <p className="text-xl mb-8" style={{ color: MUTED }}>Start creating professional thumbnails today and watch your engagement grow.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/dashboard">
                <Button className="rounded-xl px-8 py-3 text-base font-semibold hover:scale-105 transition-transform" style={{ background: `linear-gradient(to right, ${GOLD}, ${DEEP})`, color: DARK }}>
                  Get Started Free <Sparkles className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link href="/features">
                <Button variant="outline" className="rounded-xl px-8 py-3 text-base" style={{ border: `1px solid ${GOLD}/30`, color: "#f5f5f5" }}>
                  Learn More <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t py-8 mt-12" style={{ background: SURF, borderColor: `${GOLD}/10` }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p style={{ color: MUTED }}>© 2025 VibeThumb. All rights reserved.</p>
          <div className="flex gap-6">
            {["Terms", "Privacy", "Contact"].map((l) => (
              <Link key={l} href="#" className="text-sm transition-colors hover:text-[oklch(0.879_0.169_91.605)]" style={{ color: MUTED }}>{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
