"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, Settings, ArrowRight, ArrowLeft } from "lucide-react";

const Step3Format = ({ 
  selectedFormats, 
  setSelectedFormats, 
  variantCount, 
  setVariantCount, 
  onNext, 
  onPrev 
}) => {
  const formats = [
    {
      id: "youtube",
      name: "YouTube",
      icon: Monitor,
      dimensions: "1280 × 720",
      description: "Standard YouTube thumbnail",
      aspectRatio: "16:9"
    },
    {
      id: "shorts",
      name: "YouTube Shorts",
      icon: Smartphone,
      dimensions: "1080 × 1920",
      description: "Vertical format for Shorts",
      aspectRatio: "9:16"
    }
  ];

  const toggleFormat = (formatId) => {
    setSelectedFormats(prev => 
      prev.includes(formatId) 
        ? prev.filter(id => id !== formatId)
        : [...prev, formatId]
    );
  };

  const totalThumbnails = selectedFormats.length * variantCount;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Choose Format & Variants
          </span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Select thumbnail formats and how many variants you want
        </p>
      </div>

      {/* Format Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Settings className="h-5 w-5 text-purple-400" />
          Select Formats
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formats.map((format) => {
            const IconComponent = format.icon;
            const isSelected = selectedFormats.includes(format.id);
            
            return (
              <div
                key={format.id}
                onClick={() => toggleFormat(format.id)}
                className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                  isSelected
                    ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/20"
                    : "border-gray-600 hover:border-gray-500 bg-card/50"
                }`}
              >
                {/* Selected Indicator */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${isSelected ? 'bg-purple-500/20' : 'bg-gray-700/50'}`}>
                    <IconComponent className={`h-8 w-8 ${isSelected ? 'text-purple-400' : 'text-gray-400'}`} />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{format.name}</h4>
                    <p className="text-sm text-gray-400">{format.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>{format.dimensions}</span>
                      <span>{format.aspectRatio}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Variant Count */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Number of Variants per Format</h3>
        <div className="flex items-center justify-center gap-4 p-6 bg-card/50 rounded-xl border border-gray-600">
          <Button
            onClick={() => setVariantCount(Math.max(1, variantCount - 1))}
            variant="outline"
            size="sm"
            className="w-10 h-10 p-0 border-gray-600"
          >
            -
          </Button>
          
          <div className="text-center min-w-20">
            <div className="text-2xl font-bold text-purple-400">{variantCount}</div>
            <div className="text-xs text-gray-500">variant{variantCount > 1 ? 's' : ''}</div>
          </div>
          
          <Button
            onClick={() => setVariantCount(Math.min(5, variantCount + 1))}
            variant="outline"
            size="sm"
            className="w-10 h-10 p-0 border-gray-600"
          >
            +
          </Button>
        </div>
      </div>

      {/* Summary */}
      {selectedFormats.length > 0 && (
        <div className="mb-8 p-6 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-xl">
          <h3 className="font-semibold mb-2">Generation Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Formats:</span>
              <div className="font-medium">{selectedFormats.length}</div>
            </div>
            <div>
              <span className="text-gray-400">Variants:</span>
              <div className="font-medium">{variantCount}</div>
            </div>
            <div>
              <span className="text-gray-400">Total:</span>
              <div className="font-medium text-purple-400">{totalThumbnails}</div>
            </div>
            <div>
              <span className="text-gray-400">Credits:</span>
              <div className="font-medium text-blue-400">{totalThumbnails}</div>
            </div>
          </div>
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
          onClick={onNext}
          disabled={selectedFormats.length === 0}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next Step
          <ArrowRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default Step3Format;
