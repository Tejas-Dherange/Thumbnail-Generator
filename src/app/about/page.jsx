"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Sparkles, 
  Users, 
  Target, 
  Award,
  Globe,
  Heart,
  Zap,
  Star,
  Mail,
  MapPin,
  Phone,
  User
} from 'lucide-react';

export default function About() {
  const team = [
    {
      name: "Alex Chen",
      role: "Founder & CEO",
      bio: "Former YouTube creator with 2M+ subscribers. Built ThumbnailAI to solve the thumbnail creation problem.",
      image: "/api/placeholder/150/150"
    },
    {
      name: "Sarah Kim",
      role: "Head of AI",
      bio: "AI researcher with 10+ years experience. Specialized in computer vision and generative models.",
      image: "/api/placeholder/150/150"
    },
    {
      name: "Mike Rodriguez",
      role: "Lead Designer",
      bio: "Design expert who's created thumbnails for top YouTube channels and major brands.",
      image: "/api/placeholder/150/150"
    }
  ];

  const stats = [
    { icon: <Users className="h-6 w-6" />, number: "50K+", label: "Creators" },
    { icon: <Sparkles className="h-6 w-6" />, number: "1M+", label: "Thumbnails Generated" },
    { icon: <Globe className="h-6 w-6" />, number: "150+", label: "Countries" },
    { icon: <Award className="h-6 w-6" />, number: "99%", label: "Satisfaction Rate" }
  ];

  const values = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Creator-First",
      description: "Everything we build is designed with creators in mind, addressing real problems they face daily."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Innovation",
      description: "We leverage cutting-edge AI technology to make thumbnail creation faster and more effective."
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Community",
      description: "We believe in supporting the creator community and helping everyone succeed together."
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Excellence",
      description: "We're committed to delivering the highest quality thumbnails that drive real results."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-12 pt-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6">
            About ThumbnailAI
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            We're on a mission to help content creators succeed by making professional thumbnail creation accessible to everyone.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 rounded-full w-fit mx-auto mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-20 border border-gray-700">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
            <div className="text-gray-300 leading-relaxed space-y-4">
              <p>
                ThumbnailAI was born from a simple frustration: spending hours creating thumbnails instead of focusing on content creation. 
                Our founder, Alex Chen, was a successful YouTube creator who found himself spending more time on design than on what he loved most - creating videos.
              </p>
              <p>
                After struggling with expensive designers and complex design tools, Alex realized there had to be a better way. 
                He teamed up with AI experts and designers to create a solution that would democratize professional thumbnail creation.
              </p>
              <p>
                Today, ThumbnailAI helps thousands of creators worldwide save time and create thumbnails that actually convert viewers into subscribers. 
                We're proud to be part of the creator economy and to help amazing content reach the audiences it deserves.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-gray-400">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                <div className="p-3 bg-purple-600/20 rounded-lg w-fit mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-gray-400">The people behind ThumbnailAI</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-purple-400 mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-20 border border-gray-700">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Get in Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-purple-400" />
                    <span className="text-gray-300">hello@thumbnailai.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-purple-400" />
                    <span className="text-gray-300">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-purple-400" />
                    <span className="text-gray-300">San Francisco, CA</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4">Support</h3>
                <p className="text-gray-400 mb-4">
                  Need help? Our support team is here to assist you with any questions or issues.
                </p>
                <Link href="/contact">
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    Contact Support
                    <Mail className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Join Thousands of Creators</h2>
          <p className="text-xl mb-8 opacity-90">
            Start creating professional thumbnails today and watch your engagement grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Get Started Free
                <Sparkles className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link href="/features">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg">
                Learn More
                <ArrowLeft className="h-5 w-5 ml-2 rotate-180" />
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
