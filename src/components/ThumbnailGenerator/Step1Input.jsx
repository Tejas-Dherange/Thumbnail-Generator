"use client";
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Image as ImageIcon, Type, FileText, ArrowRight } from "lucide-react";

const GOLD   = "oklch(0.879 0.169 91.605)";
const AMBER  = "oklch(0.828 0.189 84.429)";
const DEEP   = "oklch(0.681 0.162 75.834)";
const DARK   = "#0a0805";

const inputCls =
  "w-full h-32 rounded-xl px-4 py-3 placeholder-[#6b7280] resize-none focus:outline-none transition-colors";

const Step1Input = ({
  uploadedImage, uploadedImageUrl,
  text, setText,
  prompt, setPrompt,
  onImageUpload, onNext, isNextDisabled,
}) => {
  const fileInputRef = useRef(null);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: `linear-gradient(to right, ${GOLD}, ${DEEP})` }}
          >
            Choose Your Input
          </span>
        </h2>
        <p className="text-sm md:text-base" style={{ color: "#a1a1a1" }}>
          Upload an image, add text, or provide a custom prompt to get started
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Image Upload */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <ImageIcon className="h-5 w-5" style={{ color: GOLD }} />
            <h3 className="font-semibold text-lg text-neutral-50">Upload Image</h3>
          </div>

          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed rounded-xl p-6 cursor-pointer transition-all duration-300"
            style={
              uploadedImage
                ? { borderColor: GOLD, background: `${GOLD}/10` }
                : { borderColor: "oklch(0.35 0 0)" }
            }
            onMouseEnter={(e) => { if (!uploadedImage) e.currentTarget.style.borderColor = `${GOLD}/50`; }}
            onMouseLeave={(e) => { if (!uploadedImage) e.currentTarget.style.borderColor = "oklch(0.35 0 0)"; }}
          >
            {uploadedImageUrl ? (
              <div className="space-y-3">
                <img src={uploadedImageUrl} alt="Uploaded" className="w-full h-32 object-cover rounded-lg" />
                <p className="text-sm text-center" style={{ color: AMBER }}>✓ Image uploaded</p>
              </div>
            ) : (
              <div className="text-center space-y-3">
                <Upload className="h-12 w-12 mx-auto" style={{ color: "#6b7280" }} />
                <p className="text-sm" style={{ color: "#a1a1a1" }}>Click to upload or drag &amp; drop</p>
                <p className="text-xs" style={{ color: "#6b7280" }}>PNG, JPG up to 10MB</p>
              </div>
            )}
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={onImageUpload} className="hidden" />
        </div>

        {/* Text */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <Type className="h-5 w-5" style={{ color: AMBER }} />
            <h3 className="font-semibold text-lg text-neutral-50">Add Text</h3>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text for your thumbnail..."
            className={inputCls}
            style={{
              background: "oklch(0.205 0 0)",
              border: `1px solid oklch(0.35 0 0)`,
              color: "#f5f5f5",
            }}
            onFocus={(e) => { e.target.style.borderColor = AMBER; e.target.style.boxShadow = `0 0 0 2px ${AMBER}/20`; }}
            onBlur={(e)  => { e.target.style.borderColor = "oklch(0.35 0 0)"; e.target.style.boxShadow = "none"; }}
          />
          {text.trim() && <p className="text-sm" style={{ color: AMBER }}>✓ Text added</p>}
        </div>

        {/* Custom Prompt */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="h-5 w-5" style={{ color: GOLD }} />
            <h3 className="font-semibold text-lg text-neutral-50">Custom Prompt</h3>
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your thumbnail in detail..."
            className={inputCls}
            style={{
              background: "oklch(0.205 0 0)",
              border: `1px solid oklch(0.35 0 0)`,
              color: "#f5f5f5",
            }}
            onFocus={(e) => { e.target.style.borderColor = GOLD; e.target.style.boxShadow = `0 0 0 2px ${GOLD}/20`; }}
            onBlur={(e)  => { e.target.style.borderColor = "oklch(0.35 0 0)"; e.target.style.boxShadow = "none"; }}
          />
          {prompt.trim() && <p className="text-sm" style={{ color: GOLD }}>✓ Prompt added</p>}
        </div>
      </div>

      <div className="flex justify-center">
        <Button
          onClick={onNext}
          disabled={isNextDisabled}
          className="px-8 py-3 rounded-xl text-base font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
          style={{
            background: isNextDisabled ? "oklch(0.35 0 0)" : `linear-gradient(to right, ${GOLD}, ${DEEP})`,
            color: DARK,
            boxShadow: isNextDisabled ? "none" : `0 12px 24px ${GOLD}/25`,
          }}
        >
          Next Step
          <ArrowRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default Step1Input;
