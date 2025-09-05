"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowLeft, Loader2, Coins } from "lucide-react";

const Step4Generate = ({ 
  videoType,
  setVideoType,
  mood,
  setMood,
  targetAudience,
  setTargetAudience,
  callToAction,
  setCallToAction,
  colorScheme,
  setColorScheme,
  textPlacement,
  setTextPlacement,
  onGenerate,
  onPrev,
  isGenerating,
  isEnhancingPrompt,
  userData,
  totalCreditsNeeded
}) => {
  const options = {
    videoType: [
      { id: "tutorial", label: "Tutorial", icon: "📚" },
      { id: "entertainment", label: "Entertainment", icon: "🎭" },
      { id: "gaming", label: "Gaming", icon: "🎮" },
      { id: "vlog", label: "Vlog", icon: "📹" },
      { id: "review", label: "Review", icon: "⭐" },
      { id: "news", label: "News", icon: "📰" }
    ],
    mood: [
      { id: "exciting", label: "Exciting", icon: "⚡" },
      { id: "calm", label: "Calm", icon: "🌸" },
      { id: "professional", label: "Professional", icon: "💼" },
      { id: "fun", label: "Fun", icon: "🎉" },
      { id: "mysterious", label: "Mysterious", icon: "🔮" },
      { id: "energetic", label: "Energetic", icon: "🔥" }
    ],
    targetAudience: [
      { id: "general", label: "General", icon: "👥" },
      { id: "kids", label: "Kids", icon: "👶" },
      { id: "teens", label: "Teens", icon: "🧑‍🎓" },
      { id: "adults", label: "Adults", icon: "👨‍💼" },
      { id: "seniors", label: "Seniors", icon: "👴" },
      { id: "professionals", label: "Professionals", icon: "💼" }
    ],
    callToAction: [
      { id: "watch now", label: "Watch Now", icon: "▶️" },
      { id: "learn more", label: "Learn More", icon: "📖" },
      { id: "subscribe", label: "Subscribe", icon: "🔔" },
      { id: "download", label: "Download", icon: "⬇️" },
      { id: "buy now", label: "Buy Now", icon: "🛒" },
      { id: "join us", label: "Join Us", icon: "🤝" }
    ],
    colorScheme: [
      { id: "vibrant", label: "Vibrant", icon: "🌈" },
      { id: "dark", label: "Dark", icon: "🌙" },
      { id: "light", label: "Light", icon: "☀️" },
      { id: "monochrome", label: "Monochrome", icon: "⚫" },
      { id: "pastel", label: "Pastel", icon: "🎨" },
      { id: "neon", label: "Neon", icon: "💫" }
    ],
    textPlacement: [
      { id: "center", label: "Center", icon: "📍" },
      { id: "top", label: "Top", icon: "⬆️" },
      { id: "bottom", label: "Bottom", icon: "⬇️" },
      { id: "left", label: "Left", icon: "⬅️" },
      { id: "right", label: "Right", icon: "➡️" },
      { id: "corner", label: "Corner", icon: "📐" }
    ]
  };

  const OptionSelector = ({ title, value, setValue, options, columns = 3 }) => (
    <div className="mb-6">
      <h4 className="font-medium mb-3 text-sm text-gray-300">{title}</h4>
      <div className={`grid grid-cols-2 md:grid-cols-${columns} gap-2`}>
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => setValue(option.id)}
            className={`p-3 rounded-lg border transition-all duration-200 text-sm ${
              value === option.id
                ? "border-purple-500 bg-purple-500/20 text-purple-300"
                : "border-gray-600 bg-gray-800/50 text-gray-400 hover:border-gray-500 hover:bg-gray-700/50"
            }`}
          >
            <span className="mr-2">{option.icon}</span>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );

  const hasEnoughCredits = !userData || userData.credits >= totalCreditsNeeded;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            AI Enhancement & Generate
          </span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Fine-tune your thumbnail with AI optimization settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="space-y-4">
          <OptionSelector
            title="Content Type"
            value={videoType}
            setValue={setVideoType}
            options={options.videoType}
            columns={2}
          />
          
          <OptionSelector
            title="Mood & Tone"
            value={mood}
            setValue={setMood}
            options={options.mood}
            columns={2}
          />
          
          <OptionSelector
            title="Target Audience"
            value={targetAudience}
            setValue={setTargetAudience}
            options={options.targetAudience}
            columns={2}
          />
        </div>

        <div className="space-y-4">
          <OptionSelector
            title="Call to Action"
            value={callToAction}
            setValue={setCallToAction}
            options={options.callToAction}
            columns={2}
          />
          
          <OptionSelector
            title="Color Scheme"
            value={colorScheme}
            setValue={setColorScheme}
            options={options.colorScheme}
            columns={2}
          />
          
          <OptionSelector
            title="Text Placement"
            value={textPlacement}
            setValue={setTextPlacement}
            options={options.textPlacement}
            columns={2}
          />
        </div>
      </div>

      {/* Credit Information */}
      {userData && (
        <div className="mb-6 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Coins className="h-4 w-4 text-purple-400" />
              <span>Available Credits: <span className="font-bold text-purple-300">{userData.credits}</span></span>
            </div>
            <div className="flex items-center gap-2">
              <span>Cost: <span className="font-bold text-blue-300">{totalCreditsNeeded} credits</span></span>
            </div>
          </div>
          
          {!hasEnoughCredits && (
            <div className="mt-2 text-red-400 text-sm">
              ⚠️ Insufficient credits. You need {totalCreditsNeeded - userData.credits} more credits.
            </div>
          )}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <Button
          onClick={onPrev}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-700 px-6 py-3 rounded-xl"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Previous
        </Button>

        <Button
          onClick={onGenerate}
          disabled={isGenerating || !hasEnoughCredits}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              {isEnhancingPrompt ? "Enhancing..." : "Generating..."}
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
