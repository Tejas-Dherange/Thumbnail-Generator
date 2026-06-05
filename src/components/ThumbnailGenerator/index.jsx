"use client";
import React, { useState, useRef } from "react";
import { useUser } from "@clerk/nextjs";
import { useUserData } from "@/hooks/useUserData";
import StepIndicator from "./StepIndicator";
import Step1Input from "./Step1Input";
import Step2Style from "./Step2Style";
import Step3Format from "./Step3Format";
import Step4Generate from "./Step4Generate";
import Step5Results from "./Step5Results";

const ThumbnailGenerator = () => {
  const { user } = useUser();
  const { userData, logUsage } = useUserData();
  
  // Step management
  const [currentStep, setCurrentStep] = useState(1);
  
  // Step 1 - Input
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [text, setText] = useState("");
  const [prompt, setPrompt] = useState("");
  const fileInputRef = useRef(null);
  
  // Step 2 - Style
  const [style, setStyle] = useState("enhanced");
  
  // Step 3 - Format
  const [selectedFormats, setSelectedFormats] = useState(["youtube"]);
  const [variantCount, setVariantCount] = useState(2);
  
  // Step 4 - Generate settings
  const [videoType, setVideoType] = useState("tutorial");
  const [mood, setMood] = useState("exciting");
  const [targetAudience, setTargetAudience] = useState("general");
  const [callToAction, setCallToAction] = useState("watch now");
  const [colorScheme, setColorScheme] = useState("vibrant");
  const [textPlacement, setTextPlacement] = useState("center");
  
  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [enhancedPrompts, setEnhancedPrompts] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  // UI state
  const [savingStates, setSavingStates] = useState({});
  const [sharingStates, setSharingStates] = useState({});

  const steps = [
    { title: "Input", description: "Add content" },
    { title: "Style", description: "Choose look" },
    { title: "Format", description: "Set dimensions" },
    { title: "Generate", description: "AI settings" },
    { title: "Results", description: "Download" }
  ];

  // Calculate credits needed - 30 credits per generation (regardless of number of thumbnails)
  const CREDITS_PER_GENERATION = 30;
  const totalCreditsNeeded = CREDITS_PER_GENERATION;

  // Step navigation
  const nextStep = () => setCurrentStep(prev => Math.min(5, prev + 1));
  const prevStep = () => setCurrentStep(prev => Math.max(1, prev - 1));
  const goToStep = (step) => setCurrentStep(step);

  // Input validation
  const isStep1Valid = uploadedImage || text.trim() || prompt.trim();

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("Image size should be less than 10MB");
        return;
      }

      setUploadedImage(file);
      const imageUrl = URL.createObjectURL(file);
      setUploadedImageUrl(imageUrl);
      setError("");
      setSuccess("Image uploaded successfully!");
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  // Generate thumbnails
  const handleGenerate = async () => {
    if (!isStep1Valid) {
      setError("Please provide at least one input (image, text, or prompt)");
      return;
    }

    // Check credits
    if (userData && userData.credits < totalCreditsNeeded) {
      setError(`Not enough credits. You need ${totalCreditsNeeded} credits to generate thumbnails, but have only ${userData.credits}.`);
      return;
    }

    setIsGenerating(true);
    setIsEnhancingPrompt(!prompt.trim());
    setError("");
    setEnhancedPrompts([]);

    const formData = new FormData();

    // Add inputs
    if (uploadedImage) formData.append("image", uploadedImage);
    if (text.trim()) formData.append("text", text);
    if (prompt.trim()) formData.append("prompt", prompt);

    // Add settings
    formData.append("style", style);
    formData.append("selectedFormats", JSON.stringify(selectedFormats));
    formData.append("variantCount", variantCount);
    formData.append("videoType", videoType);
    formData.append("mood", mood);
    formData.append("targetAudience", targetAudience);
    formData.append("callToAction", callToAction);
    formData.append("colorScheme", colorScheme);
    formData.append("textPlacement", textPlacement);

    try {
      const response = await fetch("/api/generateThumbnails", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setGeneratedImages(data.thumbnails);

        if (data.enhancedPrompts && data.enhancedPrompts.length > 0) {
          setEnhancedPrompts(data.enhancedPrompts);
        }

        // Log usage
        try {
          const inputCount = [uploadedImage, text.trim(), prompt.trim()].filter(Boolean).length;
          await logUsage(
            `generation_${Date.now()}`,
            inputCount,
            totalCreditsNeeded
          );
        } catch (usageError) {
          console.error("Error logging usage:", usageError);
        }

        setSuccess(`${data.totalGenerated} thumbnails generated successfully!`);
        setTimeout(() => setSuccess(""), 4000);
        
        // Move to results step
        setCurrentStep(5);
      } else {
        setError(data.error || "Failed to generate thumbnails");
      }
    } catch (error) {
      console.error("Generation error:", error);
      setError("Network error. Please try again.");
    } finally {
      setIsGenerating(false);
      setIsEnhancingPrompt(false);
    }
  };

  // Download thumbnail
  const handleDownload = async (thumbnail) => {
    try {
      const link = document.createElement("a");
      link.href = thumbnail.url;
      link.download = `thumbnail-${thumbnail.formatName}-v${thumbnail.variant}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download error:", error);
      setError("Failed to download thumbnail");
    }
  };

  // Save thumbnail
  const handleSave = async (thumbnail) => {
    setSavingStates(prev => ({ ...prev, [thumbnail.id]: true }));
    
    try {
      const response = await fetch("/api/saveThumbnail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageData: thumbnail.url,
          metadata: {
            format: thumbnail.formatName || thumbnail.format,
            variant: thumbnail.variant,
            dimensions: thumbnail.dimensions,
            description: thumbnail.description,
            // userId will be set by the API using authenticated user
          },
        }),
      });

      const data = await response.json();
      
      if (response.status === 401) {
        setError("Please sign in to save thumbnails");
        return;
      }
      if (data.success) {
        setSuccess("Thumbnail saved successfully!");
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError("Failed to save thumbnail");
      }
    } catch (error) {
      console.error("Save error:", error);
      setError("Failed to save thumbnail");
    } finally {
      setSavingStates(prev => ({ ...prev, [thumbnail.id]: false }));
    }
  };

  // Share thumbnail
  const handleShare = async (thumbnail) => {
    setSharingStates(prev => ({ ...prev, [thumbnail.id]: true }));
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Check out my AI-generated thumbnail!",
          text: "Created with AI Thumbnail Generator",
          url: thumbnail.url,
        });
      } else {
        await navigator.clipboard.writeText(thumbnail.url);
        setSuccess("Thumbnail URL copied to clipboard!");
        setTimeout(() => setSuccess(""), 3000);
      }
    } catch (error) {
      console.error("Share error:", error);
      setError("Failed to share thumbnail");
    } finally {
      setSharingStates(prev => ({ ...prev, [thumbnail.id]: false }));
    }
  };

  // Preview thumbnail (now handled internally in Step5Results)
  const handlePreview = (thumbnail) => {
    // This function is kept for compatibility but preview is now handled in Step5Results
    console.log('Preview function called for:', thumbnail.id);
  };

  // Start new generation
  const handleNewGeneration = () => {
    setCurrentStep(1);
    setGeneratedImages([]);
    setError("");
    setSuccess("");
  };

  // Reset all
  const resetAll = () => {
    setUploadedImage(null);
    setUploadedImageUrl(null);
    setText("");
    setPrompt("");
    setStyle("enhanced");
    setSelectedFormats(["youtube"]);
    setVariantCount(2);
    setVideoType("tutorial");
    setMood("exciting");
    setTargetAudience("general");
    setCallToAction("watch now");
    setColorScheme("vibrant");
    setTextPlacement("center");
    setGeneratedImages([]);
    setError("");
    setSuccess("");
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen" style={{ background: "#0a0805" }}>
      <div className="container mx-auto px-4 py-8 pt-20">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(to right, oklch(0.879 0.169 91.605), oklch(0.681 0.162 75.834))" }}
            >
              AI Thumbnail Generator
            </span>
          </h1>
          <p className="text-sm md:text-base" style={{ color: "#a1a1a1" }}>
            Welcome back, {user?.firstName || "Creator"}! Create stunning thumbnails in 5 easy steps.
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator 
          currentStep={currentStep} 
          totalSteps={5} 
          steps={steps}
        />

        {/* Error/Success Messages */}
        {error && (
          <div className="max-w-4xl mx-auto mb-6 p-4 rounded-xl text-center" style={{ background: "oklch(0.577 0.245 27.325 / 0.15)", border: "1px solid oklch(0.577 0.245 27.325 / 0.4)", color: "#fca5a5" }}>
            {error}
          </div>
        )}

        {success && (
          <div className="max-w-4xl mx-auto mb-6 p-4 rounded-xl text-center" style={{ background: "oklch(0.879 0.169 91.605 / 0.1)", border: "1px solid oklch(0.879 0.169 91.605 / 0.35)", color: "oklch(0.879 0.169 91.605)" }}>
            {success}
          </div>
        )}

        {/* Step Content */}
        <div className="min-h-[500px] flex items-start justify-center">
          {currentStep === 1 && (
            <Step1Input
              uploadedImage={uploadedImage}
              uploadedImageUrl={uploadedImageUrl}
              text={text}
              setText={setText}
              prompt={prompt}
              setPrompt={setPrompt}
              onImageUpload={handleImageUpload}
              onNext={nextStep}
              isNextDisabled={!isStep1Valid}
            />
          )}

          {currentStep === 2 && (
            <Step2Style
              style={style}
              setStyle={setStyle}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}

          {currentStep === 3 && (
            <Step3Format
              selectedFormats={selectedFormats}
              setSelectedFormats={setSelectedFormats}
              variantCount={variantCount}
              setVariantCount={setVariantCount}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}

          {currentStep === 4 && (
            <Step4Generate
              videoType={videoType}
              setVideoType={setVideoType}
              mood={mood}
              setMood={setMood}
              targetAudience={targetAudience}
              setTargetAudience={setTargetAudience}
              callToAction={callToAction}
              setCallToAction={setCallToAction}
              colorScheme={colorScheme}
              setColorScheme={setColorScheme}
              textPlacement={textPlacement}
              setTextPlacement={setTextPlacement}
              onGenerate={handleGenerate}
              onPrev={prevStep}
              isGenerating={isGenerating}
              isEnhancingPrompt={isEnhancingPrompt}
              userData={userData}
              totalCreditsNeeded={totalCreditsNeeded}
            />
          )}

          {currentStep === 5 && (
            <Step5Results
              generatedImages={generatedImages}
              onDownload={handleDownload}
              onSave={handleSave}
              onShare={handleShare}
              onPreview={handlePreview}
              onNewGeneration={handleNewGeneration}
              onPrev={prevStep}
              savingStates={savingStates}
              sharingStates={sharingStates}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ThumbnailGenerator;
