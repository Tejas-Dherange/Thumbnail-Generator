"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Download, Palette, Monitor, Smartphone, Cloud, Share2, Crown, BarChart3, Layers, ArrowRight } from "lucide-react";

const GOLD="oklch(0.879 0.169 91.605)";const AMBER="oklch(0.828 0.189 84.429)";const DEEP="oklch(0.681 0.162 75.834)";const DARK="#0a0805";const SURF="oklch(0.205 0 0)";const MUTED="#a1a1a1";
const ic=[GOLD,AMBER,DEEP];

const features=[
  {icon:Sparkles,title:"AI-Powered Generation",desc:"Advanced AI models create stunning thumbnails automatically.",details:["Gemini 2.5 Flash analysis","GPT-4 prompt enhancement","Smart text placement","Color optimization"]},
  {icon:Monitor,title:"YouTube Format (16:9)",desc:"Perfect thumbnails for regular YouTube videos.",details:["1920×1080 resolution","Eye-catching designs","Title text integration","Engagement optimization"]},
  {icon:Smartphone,title:"Shorts Format (9:16)",desc:"Vertical thumbnails for Shorts and mobile.",details:["1080×1920 resolution","Mobile-first design","Vertical layouts","Short-form optimization"]},
  {icon:Layers,title:"Multiple Variants",desc:"Generate multiple options to A/B test.",details:["Up to 10 variants","Different styles","A/B testing ready","Performance optimization"]},
  {icon:Palette,title:"Style Customization",desc:"Match your brand and content type.",details:["Gaming, Tech, Food themes","Custom color schemes","Brand consistency","Audience targeting"]},
  {icon:Cloud,title:"Cloud Storage",desc:"Save and access from anywhere.",details:["Cloudinary integration","Automatic backups","Cross-device access","Team collaboration"]},
  {icon:Share2,title:"Easy Sharing",desc:"Share thumbnails instantly.",details:["One-click sharing","Public share links","Social integration","Team tools"]},
  {icon:Download,title:"High-Quality Export",desc:"Download in various resolutions.",details:["Multiple formats","Up to 8K resolution","Bulk download","ZIP generation"]},
  {icon:BarChart3,title:"Performance Analytics",desc:"Track and optimize engagement.",details:["CTR tracking","A/B test results","Performance insights","Recommendations"]},
];

const plans=[
  {name:"Free",     cols:[false,false,true,false,false,false]},
  {name:"Pro",      cols:[true,true,true,true,true,true]},
  {name:"Premium",  cols:[true,true,true,true,true,true]},
];

export default function Features(){
  return(
    <div className="min-h-screen" style={{background:DARK,color:"#f5f5f5"}}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="size-96 blur-[120px] animate-pulse rounded-full absolute -right-32 -top-32" style={{background:`${GOLD}/15`}}/>
        <div className="size-80 blur-[120px] animate-pulse rounded-full absolute -left-32 top-1/2"  style={{background:`${AMBER}/10`}}/>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            <span className="text-transparent bg-clip-text" style={{backgroundImage:`linear-gradient(to right,${GOLD},${DEEP})`}}>Powerful Features</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto" style={{color:MUTED}}>Everything you need to create professional thumbnails that drive engagement.</p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map(({icon:Icon,title,desc,details},i)=>(
            <div key={i} className="rounded-2xl p-6 border backdrop-blur hover:scale-[1.02] transition-all duration-300"
              style={{background:SURF,borderColor:`${GOLD}/12`}}>
              <div className="grid size-12 rounded-xl justify-items-center items-center mb-4"
                style={{background:`${ic[i%3]}/15`,border:`1px solid ${ic[i%3]}/25`}}>
                <Icon className="size-6" style={{color:ic[i%3]}}/>
              </div>
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-sm mb-4" style={{color:MUTED}}>{desc}</p>
              <ul className="space-y-1.5">
                {details.map((d,j)=>(
                  <li key={j} className="flex items-center text-sm" style={{color:"#d4d4d4"}}>
                    <div className="w-1.5 h-1.5 rounded-full mr-3 flex-shrink-0" style={{background:GOLD}}/>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">Feature Comparison</h2>
            <p style={{color:MUTED}}>See what's included in each plan</p>
          </div>
          <div className="rounded-2xl overflow-hidden border" style={{background:SURF,borderColor:`${GOLD}/12`}}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr style={{background:`${GOLD}/8`}}>
                  <th className="text-left p-5 font-semibold">Feature</th>
                  {plans.map(p=><th key={p.name} className="text-center p-5 font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      {p.name==="Premium"&&<Crown className="h-4 w-4" style={{color:GOLD}}/>}{p.name}
                    </div>
                  </th>)}
                </tr></thead>
                <tbody>
                  {features.slice(0,6).map(({title},i)=>(
                    <tr key={i} className="border-t" style={{borderColor:`${GOLD}/8`}}>
                      <td className="p-5 font-medium">{title}</td>
                      {plans.map((p,j)=>(
                        <td key={j} className="p-5 text-center">
                          <div className="w-5 h-5 rounded-full mx-auto" style={{background:p.cols[i]?GOLD:"oklch(0.3 0 0)"}}/>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center rounded-3xl p-14 relative overflow-hidden"
          style={{background:`linear-gradient(135deg,${GOLD}/15,${SURF},${DEEP}/15)`,border:`1px solid ${GOLD}/30`}}>
          <div className="absolute inset-0 pointer-events-none" style={{background:`repeating-linear-gradient(to right,${GOLD}/4 0,${GOLD}/4 1px,transparent 1px,transparent 40px),repeating-linear-gradient(to bottom,${GOLD}/4 0,${GOLD}/4 1px,transparent 1px,transparent 40px)`}}/>
          <div className="relative">
            <h2 className="text-3xl font-bold mb-4">Ready to Create Amazing Thumbnails?</h2>
            <p className="text-xl mb-8" style={{color:MUTED}}>Start with our free plan and upgrade as you grow.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/dashboard"><Button className="rounded-xl px-8 py-3 text-base font-semibold hover:scale-105 transition-transform" style={{background:`linear-gradient(to right,${GOLD},${DEEP})`,color:DARK}}>Start Creating <Sparkles className="h-5 w-5 ml-2"/></Button></Link>
              <Link href="/pricing"><Button variant="outline" className="rounded-xl px-8 py-3 text-base" style={{border:`1px solid ${GOLD}/30`,color:"#f5f5f5"}}>View Pricing <Crown className="h-5 w-5 ml-2"/></Button></Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t py-8 mt-12" style={{background:SURF,borderColor:`${GOLD}/10`}}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p style={{color:MUTED}}>© 2025 VibeThumb. All rights reserved.</p>
          <div className="flex gap-6">{["Terms","Privacy","Contact"].map(l=><Link key={l} href="#" className="text-sm hover:text-[oklch(0.879_0.169_91.605)] transition-colors" style={{color:MUTED}}>{l}</Link>)}</div>
        </div>
      </div>
    </div>
  );
}
