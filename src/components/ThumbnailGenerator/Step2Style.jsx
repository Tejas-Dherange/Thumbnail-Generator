"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Palette, ArrowRight, ArrowLeft } from "lucide-react";

const GOLD  = "oklch(0.879 0.169 91.605)";
const AMBER = "oklch(0.828 0.189 84.429)";
const DEEP  = "oklch(0.681 0.162 75.834)";
const DARK  = "#0a0805";
const SURF  = "oklch(0.205 0 0)";

const styles = [
  { id: "enhanced",  name: "Enhanced",  description: "Professional & vibrant",    icon: "✨", gradient: "from-amber-400 to-orange-500"   },
  { id: "gaming",    name: "Gaming",    description: "Bold & energetic",           icon: "🎮", gradient: "from-emerald-500 to-cyan-500"  },
  { id: "tech",      name: "Tech",      description: "Modern & sleek",             icon: "💻", gradient: "from-sky-500 to-indigo-500"    },
  { id: "food",      name: "Food",      description: "Appetizing & vibrant",       icon: "🍕", gradient: "from-orange-400 to-red-500"    },
  { id: "lifestyle", name: "Lifestyle", description: "Natural & relatable",        icon: "🌟", gradient: "from-pink-400 to-yellow-400"   },
  { id: "business",  name: "Business",  description: "Professional & trustworthy", icon: "💼", gradient: "from-slate-500 to-blue-600"   },
];

const NavBtn = ({ onClick, children, disabled, primary }) => (
  <Button
    onClick={onClick}
    disabled={disabled}
    className="px-6 py-3 rounded-xl font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    style={
      primary
        ? {
            background: `linear-gradient(to right, ${GOLD}, ${DEEP})`,
            color: DARK,
            boxShadow: `0 12px 24px ${GOLD}/25`,
          }
        : {
            background: "transparent",
            border: `1px solid oklch(0.35 0 0)`,
            color: "#a1a1a1",
          }
    }
  >
    {children}
  </Button>
);

const Step2Style = ({ style, setStyle, onNext, onPrev }) => (
  <div className="w-full max-w-4xl mx-auto">
    <div className="text-center mb-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">
        <span
          className="text-transparent bg-clip-text"
          style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
        >
          Choose Your Style
        </span>
      </h2>
      <p className="text-sm md:text-base" style={{ color: "#a1a1a1" }}>
        Select a style that matches your content and audience
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {styles.map((s) => {
        const active = style === s.id;
        return (
          <div
            key={s.id}
            onClick={() => setStyle(s.id)}
            className="relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-[1.03]"
            style={
              active
                ? {
                    borderColor: GOLD,
                    background: `${GOLD}/10`,
                    boxShadow: `0 8px 24px ${GOLD}/20`,
                  }
                : {
                    borderColor: "oklch(0.35 0 0)",
                    background: SURF,
                  }
            }
          >
            {active && (
              <div
                className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: GOLD, color: DARK }}
              >
                ✓
              </div>
            )}
            <div className={`w-full h-24 rounded-lg bg-gradient-to-r ${s.gradient} mb-4 flex items-center justify-center`}>
              <span className="text-2xl">{s.icon}</span>
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-neutral-50">{s.name}</h3>
              <p className="text-sm" style={{ color: "#a1a1a1" }}>{s.description}</p>
            </div>
          </div>
        );
      })}
    </div>

    <div className="flex justify-between items-center">
      <NavBtn onClick={onPrev}>
        <ArrowLeft className="h-5 w-5 mr-2" /> Previous
      </NavBtn>
      <NavBtn onClick={onNext} primary>
        Next Step <ArrowRight className="h-5 w-5 ml-2" />
      </NavBtn>
    </div>
  </div>
);

export default Step2Style;
