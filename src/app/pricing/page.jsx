"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X, Star, Zap, Crown, Sparkles, ArrowRight, Download, Cloud, Palette, Image, Share2 } from "lucide-react";
import Link from "next/link";
import RazorpayPayment from "@/components/RazorpayPayment";

const GOLD="oklch(0.879 0.169 91.605)";const AMBER="oklch(0.828 0.189 84.429)";const DEEP="oklch(0.681 0.162 75.834)";const DARK="#0a0805";const SURF="oklch(0.205 0 0)";const MUTED="#a1a1a1";

const plans=[
  {id:"starter",name:"Starter Pack",description:"Perfect for getting started",icon:<Sparkles className="h-6 w-6"/>,price:{monthly:100,yearly:100},credits:{monthly:100,yearly:100},popular:false,
   features:["100 credits (3 generations)","High quality AI generation","Both YouTube & Shorts formats","HD export quality","Basic support","30 days validity"],limitations:[]},
  {id:"pro",name:"Pro Pack",description:"Best value for creators",icon:<Zap className="h-6 w-6"/>,price:{monthly:500,yearly:450},credits:{monthly:500,yearly:500},popular:true,
   features:["500 credits (16 generations)","Premium AI models","All formats & variants","4K export quality","Priority support","60 days validity","Bulk generation"],limitations:[]},
  {id:"premium",name:"Premium Pack",description:"For professional creators",icon:<Crown className="h-6 w-6"/>,price:{monthly:1000,yearly:900},credits:{monthly:1000,yearly:1000},popular:false,
   features:["1000 credits (33 generations)","Latest AI models","All premium features","8K export quality","24/7 priority support","90 days validity","Unlimited bulk generation","Custom styles","API access"],limitations:[]},
];

const featureList=[
  {icon:<Image className="h-5 w-5"/>,title:"AI-Powered Generation",desc:"Create stunning thumbnails with advanced AI"},
  {icon:<Palette className="h-5 w-5"/>,title:"Multiple Formats",desc:"YouTube (16:9) and Shorts (9:16) formats"},
  {icon:<Download className="h-5 w-5"/>,title:"High-Quality Export",desc:"Download in resolutions up to 8K"},
  {icon:<Cloud className="h-5 w-5"/>,title:"Cloud Storage",desc:"Save and access from anywhere"},
  {icon:<Share2 className="h-5 w-5"/>,title:"Easy Sharing",desc:"Share directly with team members"},
  {icon:<Zap className="h-5 w-5"/>,title:"Bulk Generation",desc:"Create multiple variants at once"},
];

const faqs=[
  {q:"Can I change my plan anytime?",a:"Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."},
  {q:"Do you offer refunds?",a:"We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact us for a full refund."},
  {q:"What happens if I exceed my limit?",a:"You'll be notified when you're close to your limit. You can upgrade your plan or purchase additional credits."},
  {q:"Is there a free trial for paid plans?",a:"Yes! Pro and Premium plans come with a 7-day free trial. No credit card required to start."},
  {q:"Can I use generated thumbnails commercially?",a:"Yes! All thumbnails generated with paid plans have full commercial usage rights."},
];

const planColors=[`${GOLD}/15`,`${AMBER}/15`,`${DEEP}/15`];
const planBorders=[`${GOLD}/20`,`${AMBER}/35`,`${DEEP}/20`];

export default function PricingPage(){
  const [billing,setBilling]=useState("monthly");
  const [showPayment,setShowPayment]=useState(false);
  const [paymentPlan,setPaymentPlan]=useState(null);

  const handleBuy=(plan)=>{
    setPaymentPlan({...plan,finalPrice:billing==="yearly"?plan.price.yearly:plan.price.monthly,billingCycle:"onetime",totalAmount:billing==="yearly"?plan.price.yearly:plan.price.monthly});
    setShowPayment(true);
  };
  const handleClose=()=>{setShowPayment(false);setPaymentPlan(null);};
  const handleSuccess=()=>{setShowPayment(false);setPaymentPlan(null);window.location.href="/dashboard?payment=success";};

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
            <span className="text-transparent bg-clip-text" style={{backgroundImage:`linear-gradient(to right,${GOLD},${DEEP})`}}>Buy Credits</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-6" style={{color:MUTED}}>
            Purchase credits to create stunning thumbnails. Each generation costs 30 credits.
          </p>
          <div className="inline-block rounded-xl px-6 py-3 mb-8" style={{background:`${GOLD}/10`,border:`1px solid ${GOLD}/25`}}>
            <p className="font-semibold" style={{color:AMBER}}>💡 1 ₹ = 1 Credit &nbsp;|&nbsp; 30 Credits = 1 Generation</p>
          </div>

          {/* Billing toggle */}
          <div className="flex items-center justify-center">
            <div className="flex rounded-xl p-1" style={{background:SURF,border:`1px solid ${GOLD}/15`}}>
              {["monthly","yearly"].map(b=>(
                <button key={b} onClick={()=>setBilling(b)}
                  className="px-6 py-2 rounded-lg text-sm font-medium transition-all"
                  style={billing===b?{background:`linear-gradient(to right,${GOLD},${DEEP})`,color:DARK}:{color:MUTED}}>
                  {b==="monthly"?"Regular Price":(<>Bulk Discount <span className="ml-2 px-2 py-0.5 rounded-full text-xs" style={{background:"oklch(0.5 0.15 145)",color:"#fff"}}>Save 10%</span></>)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan,i)=>{
            const price=billing==="yearly"?plan.price.yearly:plan.price.monthly;
            const credits=plan.credits[billing==="yearly"?"yearly":"monthly"];
            return(
              <div key={plan.id}
                className="relative rounded-2xl p-8 border transition-all hover:scale-[1.02] duration-300"
                style={{background:planColors[i],border:`1px solid ${planBorders[i]}`,boxShadow:plan.popular?`0 0 40px ${AMBER}/20`:"none"}}>
                {plan.popular&&(
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold" style={{background:`linear-gradient(to right,${GOLD},${DEEP})`,color:DARK}}>
                      <Star className="h-3.5 w-3.5"/> Most Popular
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl" style={{background:`${GOLD}/20`}}>
                    <span style={{color:GOLD}}>{plan.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    <p className="text-sm" style={{color:MUTED}}>{plan.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">₹{price}</span>
                    <span style={{color:MUTED}}>for {credits} credits</span>
                  </div>
                  <p className="text-sm mt-1" style={{color:GOLD}}>≈ {Math.floor(credits/30)} generations</p>
                </div>

                <Button onClick={()=>handleBuy(plan)} className="w-full mb-6 rounded-xl font-semibold hover:scale-[1.02] transition-transform"
                  style={{background:`linear-gradient(to right,${GOLD},${DEEP})`,color:DARK}}>
                  Buy Credits <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>

                <ul className="space-y-2.5">
                  {plan.features.map((f,j)=>(
                    <li key={j} className="flex items-center text-sm">
                      <Check className="h-4 w-4 mr-3 flex-shrink-0" style={{color:GOLD}}/>
                      <span style={{color:"#d4d4d4"}}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Features mini-grid */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">Powerful Features</h2>
            <p style={{color:MUTED}}>Everything you need to create professional thumbnails.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureList.map(({icon,title,desc},i)=>(
              <div key={i} className="rounded-2xl p-6 border" style={{background:SURF,borderColor:`${GOLD}/12`}}>
                <div className="grid size-11 rounded-xl justify-items-center items-center mb-4" style={{background:`${GOLD}/15`,border:`1px solid ${GOLD}/25`}}>
                  <span style={{color:GOLD}}>{icon}</span>
                </div>
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm" style={{color:MUTED}}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="rounded-2xl p-10 mb-20 border text-center" style={{background:`${GOLD}/8`,borderColor:`${GOLD}/20`}}>
          <h2 className="text-3xl font-bold mb-2">Trusted by Creators Worldwide</h2>
          <p className="mb-8" style={{color:MUTED}}>Join thousands already using our platform</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[["50K+","Thumbnails Generated",GOLD],["10K+","Active Users",AMBER],["95%","Satisfaction Rate",GOLD],["24/7","Support Available",DEEP]].map(([n,l,c])=>(
              <div key={l}>
                <div className="text-3xl font-bold mb-1" style={{color:c}}>{n}</div>
                <div className="text-sm" style={{color:MUTED}}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">Frequently Asked Questions</h2>
            <p style={{color:MUTED}}>Got questions? We've got answers.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map(({q,a},i)=>(
              <div key={i} className="rounded-xl p-6 border" style={{background:SURF,borderColor:`${GOLD}/12`}}>
                <h3 className="font-semibold mb-2 text-lg">{q}</h3>
                <p style={{color:MUTED}}>{a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center rounded-3xl p-14 relative overflow-hidden"
          style={{background:`linear-gradient(135deg,${GOLD}/15,${SURF},${DEEP}/15)`,border:`1px solid ${GOLD}/30`}}>
          <div className="absolute inset-0 pointer-events-none" style={{background:`repeating-linear-gradient(to right,${GOLD}/4 0,${GOLD}/4 1px,transparent 1px,transparent 40px),repeating-linear-gradient(to bottom,${GOLD}/4 0,${GOLD}/4 1px,transparent 1px,transparent 40px)`}}/>
          <div className="relative">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8" style={{color:MUTED}}>Join thousands of creators and start generating amazing thumbnails today.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={()=>handleBuy(plans[1])} className="rounded-xl px-8 py-3 text-base font-semibold hover:scale-105 transition-transform"
                style={{background:`linear-gradient(to right,${GOLD},${DEEP})`,color:DARK}}>
                Start Now <Sparkles className="h-5 w-5 ml-2"/>
              </Button>
              <Link href="/features"><Button variant="outline" className="rounded-xl px-8 py-3 text-base" style={{border:`1px solid ${GOLD}/30`,color:"#f5f5f5"}}>
                View Features <ArrowRight className="h-5 w-5 ml-2"/>
              </Button></Link>
            </div>
          </div>
        </div>
      </div>

      {/* Razorpay modal — logic preserved */}
      {showPayment&&paymentPlan&&(
        <RazorpayPayment plan={paymentPlan} onClose={handleClose} onSuccess={handleSuccess}/>
      )}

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
