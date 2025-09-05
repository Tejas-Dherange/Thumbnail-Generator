"use client";
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Image as ImageIcon, Type, FileText, ArrowRight } from "lucide-react";

const Step1Input = ({ 
  uploadedImage, 
  uploadedImageUrl, 
  text, 
  setText, 
  prompt, 
  setPrompt, 
  onImageUpload, 
  onNext,
  isNextDisabled 
}) => {
  const fileInputRef = useRef(null);

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Choose Your Input
          </span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Upload an image, add text, or provide a custom prompt to get started
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Image Upload */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <ImageIcon className="h-5 w-5 text-purple-400" />
            <h3 className="font-semibold text-lg">Upload Image</h3>
          </div>
          
          <div
            onClick={handleFileClick}
            className={`border-2 border-dashed rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500/5 ${
              uploadedImage ? "border-purple-500 bg-purple-500/10" : "border-gray-600"
            }`}
          >
            {uploadedImageUrl ? (
              <div className="space-y-3">
                <img
                  src={uploadedImageUrl}
                  alt="Uploaded"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <p className="text-green-400 text-sm text-center">✓ Image uploaded</p>
              </div>
            ) : (
              <div className="text-center space-y-3">
                <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                <p className="text-gray-400 text-sm">
                  Click to upload or drag & drop
                </p>
                <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
              </div>
            )}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={onImageUpload}
            className="hidden"
          />
        </div>

        {/* Text Input */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <Type className="h-5 w-5 text-blue-400" />
            <h3 className="font-semibold text-lg">Add Text</h3>
          </div>
          
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text for your thumbnail..."
            className="w-full h-32 bg-background border border-gray-600 rounded-xl px-4 py-3 text-foreground placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
          />
          
          {text.trim() && (
            <p className="text-green-400 text-sm">✓ Text added</p>
          )}
        </div>

        {/* Custom Prompt */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="h-5 w-5 text-green-400" />
            <h3 className="font-semibold text-lg">Custom Prompt</h3>
          </div>
          
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your thumbnail in detail..."
            className="w-full h-32 bg-background border border-gray-600 rounded-xl px-4 py-3 text-foreground placeholder-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 resize-none"
          />
          
          {prompt.trim() && (
            <p className="text-green-400 text-sm">✓ Prompt added</p>
          )}
        </div>
      </div>

      {/* Next Button */}
      <div className="flex justify-center">
        <Button
          onClick={onNext}
          disabled={isNextDisabled}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next Step
          <ArrowRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default Step1Input;
