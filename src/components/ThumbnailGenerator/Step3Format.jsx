"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, Settings, ArrowRight, ArrowLeft } from "lucide-react";

const GOLD  = "oklch(0.879 0.169 91.605)";
const AMBER = "oklch(0.828 0.189 84.429)";
const DEEP  = "oklch(0.681 0.162 75.834)";
const DARK  = "#0a0805";
const SURF  = "oklch(0.205 0 0)";

const NavBtn = ({ onClick, children, disabled, primary }) => (
  <Button
    onClick={onClick}
    disabled={disabled}
    className="px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
    style={
      primary
        ? { background: `linear-gradient(to right, ${GOLD}, ${DEEP})`, color: DARK, boxShadow: `0 12px 24px ${GOLD}/25` }
        : { background: "transparent", border: `1px solid oklch(0.35 0 0)`, color: "#a1a1a1" }
    }
  >
    {children}
  </Button>
);

const formats = [
  { id: "youtube", name: "YouTube",       icon: Monitor,    dimensions: "1280 × 720",  description: "Standard YouTube thumbnail", aspectRatio: "16:9" },
  { id: "shorts",  name: "YouTube Shorts",icon: Smartphone, dimensions: "1080 × 1920", description: "Vertical format for Shorts",  aspectRatio: "9:16" },
];

const Step3Format = ({ selectedFormats, setSelectedFormats, variantCount, setVariantCount, onNext, onPrev }) => {
  const toggle = (id) =>
    setSelectedFormats((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );

  const total = selectedFormats.length * variantCount;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
          >
            Choose Format & Variants
          </span>
        </h2>
        <p className="text-sm md:text-base" style={{ color: "#a1a1a1" }}>
          Select thumbnail formats and how many variants you want
        </p>
      </div>

      {/* Formats */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-neutral-50">
          <Settings className="h-5 w-5" style={{ color: GOLD }} />
          Select Formats
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formats.map((fmt) => {
            const Icon = fmt.icon;
            const active = selectedFormats.includes(fmt.id);
            return (
              <div
                key={fmt.id}
                onClick={() => toggle(fmt.id)}
                className="relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                style={
                  active
                    ? { borderColor: GOLD, background: `${GOLD}/10`, boxShadow: `0 8px 24px ${GOLD}/20` }
                    : { borderColor: "oklch(0.35 0 0)", background: SURF }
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
                <div className="flex items-center gap-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{ background: active ? `${GOLD}/20` : "oklch(0.28 0 0)" }}
                  >
                    <Icon className="h-8 w-8" style={{ color: active ? GOLD : "#6b7280" }} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-neutral-50">{fmt.name}</h4>
                    <p className="text-sm" style={{ color: "#a1a1a1" }}>{fmt.description}</p>
                    <div className="flex gap-4 mt-1 text-xs" style={{ color: "#6b7280" }}>
                      <span>{fmt.dimensions}</span>
                      <span>{fmt.aspectRatio}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Variant counter */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 text-neutral-50">Number of Variants per Format</h3>
        <div
          className="flex items-center justify-center gap-4 p-6 rounded-xl border"
          style={{ background: SURF, borderColor: `${GOLD}/15` }}
        >
          <Button
            onClick={() => setVariantCount(Math.max(1, variantCount - 1))}
            variant="outline"
            size="sm"
            className="w-10 h-10 p-0 text-lg font-bold"
            style={{ border: `1px solid oklch(0.35 0 0)`, color: "#a1a1a1" }}
          >
            −
          </Button>
          <div className="text-center min-w-20">
            <div
              className="text-3xl font-bold text-transparent bg-clip-text"
              style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
            >
              {variantCount}
            </div>
            <div className="text-xs" style={{ color: "#6b7280" }}>variant{variantCount > 1 ? "s" : ""}</div>
          </div>
          <Button
            onClick={() => setVariantCount(Math.min(5, variantCount + 1))}
            variant="outline"
            size="sm"
            className="w-10 h-10 p-0 text-lg font-bold"
            style={{ border: `1px solid oklch(0.35 0 0)`, color: "#a1a1a1" }}
          >
            +
          </Button>
        </div>
      </div>

      {/* Summary */}
      {selectedFormats.length > 0 && (
        <div
          className="mb-8 p-6 rounded-xl border"
          style={{ background: `${GOLD}/8`, borderColor: `${GOLD}/25` }}
        >
          <h3 className="font-semibold mb-3 text-neutral-50">Generation Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {[
              { label: "Formats",  value: selectedFormats.length, gold: false },
              { label: "Variants", value: variantCount,           gold: false },
              { label: "Total",    value: total,                  gold: true  },
              { label: "Credits",  value: 30,                     gold: true  },
            ].map(({ label, value, gold }) => (
              <div key={label}>
                <span style={{ color: "#a1a1a1" }}>{label}:</span>
                <div
                  className="font-semibold text-base"
                  style={{ color: gold ? GOLD : "#f5f5f5" }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <NavBtn onClick={onPrev}>
          <ArrowLeft className="h-5 w-5 mr-2" /> Previous
        </NavBtn>
        <NavBtn onClick={onNext} disabled={selectedFormats.length === 0} primary>
          Next Step <ArrowRight className="h-5 w-5 ml-2" />
        </NavBtn>
      </div>
    </div>
  );
};

export default Step3Format;
