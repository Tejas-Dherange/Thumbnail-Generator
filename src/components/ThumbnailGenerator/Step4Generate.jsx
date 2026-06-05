"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowLeft, Loader2, Coins } from "lucide-react";

const GOLD  = "oklch(0.879 0.169 91.605)";
const AMBER = "oklch(0.828 0.189 84.429)";
const DEEP  = "oklch(0.681 0.162 75.834)";
const DARK  = "#0a0805";
const SURF  = "oklch(0.205 0 0)";

const OPTIONS = {
  videoType:      [
    { id: "tutorial",     label: "Tutorial",     icon: "📚" },
    { id: "entertainment",label: "Entertainment", icon: "🎭" },
    { id: "gaming",       label: "Gaming",       icon: "🎮" },
    { id: "vlog",         label: "Vlog",         icon: "📹" },
    { id: "review",       label: "Review",       icon: "⭐" },
    { id: "news",         label: "News",         icon: "📰" },
  ],
  mood:           [
    { id: "exciting",     label: "Exciting",     icon: "⚡" },
    { id: "calm",         label: "Calm",         icon: "🌸" },
    { id: "professional", label: "Professional", icon: "💼" },
    { id: "fun",          label: "Fun",          icon: "🎉" },
    { id: "mysterious",   label: "Mysterious",   icon: "🔮" },
    { id: "energetic",    label: "Energetic",    icon: "🔥" },
  ],
  targetAudience: [
    { id: "general",      label: "General",      icon: "👥" },
    { id: "kids",         label: "Kids",         icon: "👶" },
    { id: "teens",        label: "Teens",        icon: "🧑‍🎓" },
    { id: "adults",       label: "Adults",       icon: "👨‍💼" },
    { id: "seniors",      label: "Seniors",      icon: "👴" },
    { id: "professionals",label: "Professionals",icon: "💼" },
  ],
  callToAction:   [
    { id: "watch now",  label: "Watch Now",  icon: "▶️" },
    { id: "learn more", label: "Learn More", icon: "📖" },
    { id: "subscribe",  label: "Subscribe",  icon: "🔔" },
    { id: "download",   label: "Download",   icon: "⬇️" },
    { id: "buy now",    label: "Buy Now",    icon: "🛒" },
    { id: "join us",    label: "Join Us",    icon: "🤝" },
  ],
  colorScheme:    [
    { id: "vibrant",    label: "Vibrant",    icon: "🌈" },
    { id: "dark",       label: "Dark",       icon: "🌙" },
    { id: "light",      label: "Light",      icon: "☀️" },
    { id: "monochrome", label: "Monochrome", icon: "⚫" },
    { id: "pastel",     label: "Pastel",     icon: "🎨" },
    { id: "neon",       label: "Neon",       icon: "💫" },
  ],
  textPlacement:  [
    { id: "center", label: "Center", icon: "📍" },
    { id: "top",    label: "Top",    icon: "⬆️" },
    { id: "bottom", label: "Bottom", icon: "⬇️" },
    { id: "left",   label: "Left",   icon: "⬅️" },
    { id: "right",  label: "Right",  icon: "➡️" },
    { id: "corner", label: "Corner", icon: "📐" },
  ],
};

const OptionSelector = ({ title, value, setValue, options }) => (
  <div className="mb-6">
    <h4 className="font-medium mb-3 text-sm text-neutral-300">{title}</h4>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            onClick={() => setValue(o.id)}
            className="p-3 rounded-lg border text-sm transition-all duration-200 text-left"
            style={
              active
                ? { borderColor: GOLD, background: `${GOLD}/15`, color: AMBER }
                : { borderColor: "oklch(0.35 0 0)", background: "oklch(0.16 0 0)", color: "#a1a1a1" }
            }
          >
            <span className="mr-2">{o.icon}</span>{o.label}
          </button>
        );
      })}
    </div>
  </div>
);

const Step4Generate = ({
  videoType, setVideoType, mood, setMood,
  targetAudience, setTargetAudience, callToAction, setCallToAction,
  colorScheme, setColorScheme, textPlacement, setTextPlacement,
  onGenerate, onPrev, isGenerating, isEnhancingPrompt,
  userData, totalCreditsNeeded,
}) => {
  const hasEnoughCredits = !userData || userData.credits >= totalCreditsNeeded;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
          >
            AI Enhancement & Generate
          </span>
        </h2>
        <p className="text-sm md:text-base" style={{ color: "#a1a1a1" }}>
          Fine-tune your thumbnail with AI optimization settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div>
          <OptionSelector title="Content Type"    value={videoType}      setValue={setVideoType}      options={OPTIONS.videoType}      />
          <OptionSelector title="Mood & Tone"     value={mood}           setValue={setMood}           options={OPTIONS.mood}           />
          <OptionSelector title="Target Audience" value={targetAudience} setValue={setTargetAudience} options={OPTIONS.targetAudience} />
        </div>
        <div>
          <OptionSelector title="Call to Action"  value={callToAction}   setValue={setCallToAction}   options={OPTIONS.callToAction}   />
          <OptionSelector title="Color Scheme"    value={colorScheme}    setValue={setColorScheme}    options={OPTIONS.colorScheme}    />
          <OptionSelector title="Text Placement"  value={textPlacement}  setValue={setTextPlacement}  options={OPTIONS.textPlacement}  />
        </div>
      </div>

      {/* Credits info */}
      {userData && (
        <div
          className="mb-6 p-4 rounded-xl border"
          style={{ background: `${GOLD}/8`, borderColor: `${GOLD}/25` }}
        >
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-neutral-200">
              <Coins className="h-4 w-4" style={{ color: GOLD }} />
              Available: <span className="font-bold" style={{ color: GOLD }}>{userData.credits}</span>
            </div>
            <div className="text-neutral-200">
              Cost: <span className="font-bold" style={{ color: AMBER }}>{totalCreditsNeeded} credits</span>
            </div>
          </div>
          {!hasEnoughCredits && (
            <p className="mt-2 text-sm text-red-400">
              ⚠️ Insufficient credits. You need {totalCreditsNeeded - userData.credits} more.
            </p>
          )}
        </div>
      )}

      <div className="flex justify-between items-center">
        <Button
          onClick={onPrev}
          className="px-6 py-3 rounded-xl"
          style={{ background: "transparent", border: `1px solid oklch(0.35 0 0)`, color: "#a1a1a1" }}
        >
          <ArrowLeft className="h-5 w-5 mr-2" /> Previous
        </Button>

        <Button
          onClick={onGenerate}
          disabled={isGenerating || !hasEnoughCredits}
          className="px-8 py-3 rounded-xl text-base font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: (isGenerating || !hasEnoughCredits) ? "oklch(0.35 0 0)" : `linear-gradient(to right, ${GOLD}, ${DEEP})`,
            color: DARK,
            boxShadow: `0 12px 24px ${GOLD}/25`,
          }}
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              {isEnhancingPrompt ? "Enhancing…" : "Generating…"}
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5 mr-2" />
              Generate Thumbnails
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default Step4Generate;
