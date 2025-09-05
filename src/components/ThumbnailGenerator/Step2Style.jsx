"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Palette, ArrowRight, ArrowLeft } from "lucide-react";

const Step2Style = ({ 
  style, 
  setStyle, 
  onNext, 
  onPrev 
}) => {
  const styles = [
    {
      id: "enhanced",
      name: "Enhanced",
      description: "Professional & vibrant",
      icon: "✨",
      color: "from-purple-500 to-pink-500",
      preview: "Enhanced look with professional styling"
    },
    {
      id: "gaming",
      name: "Gaming",
      description: "Bold & energetic",
      icon: "🎮",
      color: "from-green-500 to-blue-500",
      preview: "High-energy gaming aesthetic"
    },
    {
      id: "tech",
      name: "Tech",
      description: "Modern & sleek",
      icon: "💻",
      color: "from-blue-500 to-cyan-500",
      preview: "Clean, modern technology theme"
    },
    {
      id: "food",
      name: "Food",
      description: "Appetizing & vibrant",
      icon: "🍕",
      color: "from-orange-500 to-red-500",
      preview: "Warm, appetizing food styling"
    },
    {
      id: "lifestyle",
      name: "Lifestyle",
      description: "Natural & relatable",
      icon: "🌟",
      color: "from-pink-500 to-yellow-500",
      preview: "Lifestyle and personal content"
    },
    {
      id: "business",
      name: "Business",
      description: "Professional & trustworthy",
      icon: "💼",
      color: "from-gray-500 to-blue-600",
      preview: "Corporate and business-focused"
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Choose Your Style
          </span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Select a style that matches your content and audience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {styles.map((styleOption) => (
          <div
            key={styleOption.id}
            onClick={() => setStyle(styleOption.id)}
            className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
              style === styleOption.id
                ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/20"
                : "border-gray-600 hover:border-gray-500 bg-card/50"
            }`}
          >
            {/* Selected Indicator */}
            {style === styleOption.id && (
              <div className="absolute top-3 right-3 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}

            {/* Style Preview */}
            <div className={`w-full h-24 rounded-lg bg-gradient-to-r ${styleOption.color} mb-4 flex items-center justify-center`}>
              <span className="text-2xl">{styleOption.icon}</span>
            </div>

            {/* Style Info */}
            <div className="space-y-2">
              <h3 className="font-semibold text-lg text-foreground">{styleOption.name}</h3>
              <p className="text-sm text-gray-400">{styleOption.description}</p>
              <p className="text-xs text-gray-500">{styleOption.preview}</p>
            </div>
          </div>
        ))}
      </div>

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
          onClick={onNext}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
        >
          Next Step
          <ArrowRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default Step2Style;
