"use client";
import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Upload,
  Sparkles,
  Download,
  Image as ImageIcon,
  Type,
  Palette,
  Zap,
  Loader2,
  Check,
  X,
  RefreshCw,
  Eye,
  Monitor,
  Smartphone,
  Copy,
  Share2,
  Settings,
  Save,
  Cloud,
  FileArchive,
  History,
  ChevronRight,
  ChevronLeft,
  Trash2,
  Crown,
  CreditCard,
} from "lucide-react";
import { useUser } from "@clerk/nextjs";
import JSZip from "jszip";
import Link from "next/link";
import { checkPlanLimits, getCurrentUsage, PLAN_LIMITS } from "@/lib/subscription";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Dashboard = () => {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  // Initialize all state hooks first
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [text, setText] = useState("");
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("enhanced");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [enhancedPrompts, setEnhancedPrompts] = useState([]);
  const [generationHistory, setGenerationHistory] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [generateBothFormats, setGenerateBothFormats] = useState(false);
  const [selectedFormats, setSelectedFormats] = useState(["youtube"]); // ["youtube", "shorts"] or individual
  const [variantCount, setVariantCount] = useState(2); // Number of variants per format
  const [savingStates, setSavingStates] = useState({}); // Track saving state for each thumbnail
  const [savedThumbnails, setSavedThumbnails] = useState([]); // Store saved thumbnails
  const [showSidePanel, setShowSidePanel] = useState(false); // Control side panel visibility
  const [loadingSavedThumbnails, setLoadingSavedThumbnails] = useState(false);
  const [sharingStates, setSharingStates] = useState({}); // Track sharing state for each thumbnail
  const [showShareModal, setShowShareModal] = useState(false); // Control share modal visibility
  const [selectedThumbnailForShare, setSelectedThumbnailForShare] = useState(null); // Selected thumbnail for sharing
  const [currentPlan, setCurrentPlan] = useState("free"); // User's current plan

  // YouTube questionnaire states
  const [videoType, setVideoType] = useState("tutorial");
  const [mood, setMood] = useState("exciting");
  const [targetAudience, setTargetAudience] = useState("general");
  const [callToAction, setCallToAction] = useState("watch now");
  const [colorScheme, setColorScheme] = useState("vibrant");
  const [textPlacement, setTextPlacement] = useState("center");

  // useRef hooks
  const fileInputRef = useRef(null);

  // Authorized email addresses for dashboard access
  const AUTHORIZED_EMAILS = process.env.NEXT_PUBLIC_AUTHORIZED_MAILS ? 
    process.env.NEXT_PUBLIC_AUTHORIZED_MAILS.split(',').map(email => email.toLowerCase().trim()) : 
    ['tejudherange2182@gmail.com', 'tejasdherange0099@gmail.com'];

  // Check email authorization
  useEffect(() => {
    if (isLoaded) {
      if (!user) {
        // User is not logged in, redirect to sign-in
        router.push('/sign-in');
        return;
      }
      
      const userEmail = user.emailAddresses?.[0]?.emailAddress;
      
      if (!userEmail || !AUTHORIZED_EMAILS.includes(userEmail.toLowerCase())) {
        // Redirect unauthorized users to home page
        router.push('/');
        return;
      }
    }
  }, [isLoaded, user, router]);

  // Don't render dashboard content until user is loaded and authorized
  if (!isLoaded || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-400" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Check authorization after user is loaded
  const userEmail = user.emailAddresses?.[0]?.emailAddress;
  if (!userEmail || !AUTHORIZED_EMAILS.includes(userEmail.toLowerCase())) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Access denied. Redirecting...</p>
        </div>
      </div>
    );
  }
  
  const styles = [
    {
      id: "enhanced",
      name: "Enhanced",
      description: "Professional & vibrant",
      icon: "✨",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "gaming",
      name: "Gaming",
      description: "Bold & energetic",
      icon: "🎮",
      color: "from-green-500 to-blue-500",
    },
    {
      id: "tech",
      name: "Tech",
      description: "Modern & sleek",
      icon: "💻",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "food",
      name: "Food",
      description: "Appetizing & vibrant",
      icon: "🍕",
      color: "from-orange-500 to-red-500",
    },
    {
      id: "travel",
      name: "Travel",
      description: "Inspiring & beautiful",
      icon: "✈️",
      color: "from-teal-500 to-green-500",
    },
    {
      id: "business",
      name: "Business",
      description: "Professional & clean",
      icon: "💼",
      color: "from-gray-500 to-blue-500",
    },
  ];

  // YouTube questionnaire options
  const questionnaireOptions = {
    videoType: [
      { id: "tutorial", name: "Tutorial/How-to", emoji: "📚" },
      { id: "entertainment", name: "Entertainment", emoji: "🎭" },
      { id: "gaming", name: "Gaming", emoji: "🎮" },
      { id: "vlog", name: "Vlog/Lifestyle", emoji: "📸" },
      { id: "review", name: "Product Review", emoji: "⭐" },
      { id: "music", name: "Music/Dance", emoji: "🎵" },
      { id: "cooking", name: "Cooking/Food", emoji: "👨‍🍳" },
      { id: "tech", name: "Tech/Science", emoji: "🔬" },
    ],
    mood: [
      { id: "exciting", name: "Exciting", emoji: "🔥" },
      { id: "calm", name: "Calm & Peaceful", emoji: "🌸" },
      { id: "dramatic", name: "Dramatic", emoji: "⚡" },
      { id: "funny", name: "Funny & Quirky", emoji: "😂" },
      { id: "mysterious", name: "Mysterious", emoji: "🔮" },
      { id: "motivational", name: "Motivational", emoji: "💪" },
    ],
    targetAudience: [
      { id: "kids", name: "Kids (5-12)", emoji: "🧒" },
      { id: "teens", name: "Teens (13-17)", emoji: "👦" },
      { id: "young-adults", name: "Young Adults (18-25)", emoji: "👨" },
      { id: "adults", name: "Adults (26-40)", emoji: "👩" },
      { id: "general", name: "General Audience", emoji: "👥" },
    ],
    callToAction: [
      { id: "watch now", name: "Watch Now!", emoji: "▶️" },
      { id: "dont miss", name: "Don't Miss This!", emoji: "⚠️" },
      { id: "amazing results", name: "Amazing Results!", emoji: "🤩" },
      { id: "mind blown", name: "Mind = Blown", emoji: "🤯" },
      { id: "you wont believe", name: "You Won't Believe...", emoji: "😱" },
      { id: "ultimate guide", name: "Ultimate Guide", emoji: "📖" },
    ],
    colorScheme: [
      { id: "vibrant", name: "Vibrant & Bold", emoji: "🌈" },
      { id: "neon", name: "Neon & Electric", emoji: "⚡" },
      { id: "warm", name: "Warm & Cozy", emoji: "🔥" },
      { id: "cool", name: "Cool & Fresh", emoji: "❄️" },
      { id: "dark", name: "Dark & Moody", emoji: "🌙" },
      { id: "pastel", name: "Soft & Pastel", emoji: "🌸" },
    ],
    textPlacement: [
      { id: "center", name: "Center Focus", emoji: "🎯" },
      { id: "top", name: "Top Bold", emoji: "⬆️" },
      { id: "bottom", name: "Bottom Impact", emoji: "⬇️" },
      { id: "side", name: "Side Dynamic", emoji: "↔️" },
      { id: "corner", name: "Corner Accent", emoji: "📐" },
    ],
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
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

  const handleGenerate = async () => {
    // Check if we have at least one input
    if (!uploadedImage && !text.trim() && !prompt.trim()) {
      setError(
        "Please upload an image, enter text, or provide a custom prompt"
      );
      return;
    }

    // Check plan limits before generation
    const planCheck = checkPlanLimits(currentPlan, 'generate_thumbnail', { thumbnailsGenerated: 0 });
    if (!planCheck.allowed) {
      setError(planCheck.message);
      return;
    }

    // Validate variant count against plan
    const variantCheck = checkPlanLimits(currentPlan, 'variant_count', { variantCount });
    if (!variantCheck.allowed) {
      setError(variantCheck.message);
      return;
    }

    // Check if shorts format is allowed
    if (selectedFormats.includes('shorts')) {
      const shortsCheck = checkPlanLimits(currentPlan, 'format_shorts');
      if (!shortsCheck.allowed) {
        setError(shortsCheck.message);
        return;
      }
    }

    setIsGenerating(true);
    setIsEnhancingPrompt(!prompt.trim()); // Only show enhancing message if we're using AI enhancement
    setError("");
    setEnhancedPrompts([]);

    const formData = new FormData();

    // Add image if available
    if (uploadedImage) {
      formData.append("image", uploadedImage);
    }

    // Add text if available
    if (text.trim()) {
      formData.append("text", text);
    }

    // Add custom prompt if available
    if (prompt.trim()) {
      formData.append("prompt", prompt);
    }

    // Add style and format preferences
    formData.append("style", style);
    formData.append("selectedFormats", JSON.stringify(selectedFormats));
    formData.append("variantCount", variantCount);

    // Add questionnaire responses for AI enhancement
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

        // Store enhanced prompts if they were generated
        if (data.enhancedPrompts && data.enhancedPrompts.length > 0) {
          setEnhancedPrompts(data.enhancedPrompts);
        }

        // Add to history
        setGenerationHistory((prev) => [
          {
            id: Date.now(),
            thumbnails: data.thumbnails,
            text: text || "Image enhancement",
            style: style,
            videoType: videoType,
            mood: mood,
            inputType: data.inputType,
            timestamp: new Date().toISOString(),
          },
          ...prev.slice(0, 9), // Keep only last 10 generations
        ]);

        const formatMessage = `${data.totalGenerated} thumbnail generated successfully!`;

        setSuccess(formatMessage);
        setTimeout(() => setSuccess(""), 4000);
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

  // Save individual thumbnail to Cloudinary
  const handleSaveThumbnail = async (thumbnail) => {
    setSavingStates(prev => ({ ...prev, [thumbnail.id]: true }));
    
    try {
      const response = await fetch("/api/saveThumbnail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageData: thumbnail.url,
          metadata: {
            format: thumbnail.formatName || thumbnail.format,
            variant: thumbnail.variant,
            dimensions: thumbnail.dimensions,
            userId: "anonymous", // Replace with actual user ID when auth is implemented
            description: thumbnail.description,
          },
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(`Thumbnail saved successfully!`);
        setSavedThumbnails(prev => [...prev, {
          ...thumbnail,
          cloudinary_url: data.data.url,
          public_id: data.data.public_id,
        }]);
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError("Failed to save thumbnail");
        setTimeout(() => setError(""), 3000);
      }
    } catch (error) {
      console.error("Save error:", error);
      setError("Failed to save thumbnail");
      setTimeout(() => setError(""), 3000);
    } finally {
      setSavingStates(prev => ({ ...prev, [thumbnail.id]: false }));
    }
  };

  // Save all generated thumbnails to Cloudinary
  const handleSaveAllThumbnails = async () => {
    if (generatedImages.length === 0) {
      setError("No thumbnails to save");
      return;
    }

    setIsGenerating(true);
    setSuccess("");
    setError("");

    try {
      const savePromises = generatedImages.map(thumbnail => 
        fetch("/api/saveThumbnail", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            imageData: thumbnail.url,
            metadata: {
              format: thumbnail.formatName || thumbnail.format,
              variant: thumbnail.variant,
              dimensions: thumbnail.dimensions,
              userId: "anonymous", // Replace with actual user ID when auth is implemented
              description: thumbnail.description,
            },
          }),
        }).then(res => res.json())
      );

      const results = await Promise.all(savePromises);
      const successful = results.filter(result => result.success);
      const failed = results.filter(result => !result.success);

      if (successful.length > 0) {
        setSuccess(`${successful.length} thumbnail${successful.length > 1 ? 's' : ''} saved successfully!`);
        
        // Update saved thumbnails
        const newSavedThumbnails = generatedImages.map((thumbnail, index) => ({
          ...thumbnail,
          cloudinary_url: results[index].success ? results[index].data.url : null,
          public_id: results[index].success ? results[index].data.public_id : null,
        })).filter(thumb => thumb.cloudinary_url);
        
        setSavedThumbnails(prev => [...prev, ...newSavedThumbnails]);
        setTimeout(() => setSuccess(""), 5000);
      }

      if (failed.length > 0) {
        setError(`Failed to save ${failed.length} thumbnail${failed.length > 1 ? 's' : ''}`);
        setTimeout(() => setError(""), 5000);
      }
    } catch (error) {
      console.error("Save all error:", error);
      setError("Failed to save thumbnails");
      setTimeout(() => setError(""), 3000);
    } finally {
      setIsGenerating(false);
    }
  };

  // Fetch saved thumbnails from Cloudinary
  const fetchSavedThumbnails = async () => {
    setLoadingSavedThumbnails(true);
    try {
      // For now, use 'anonymous' or a test user ID
      // You can replace this with actual user authentication later
      const userId = 'anonymous'; // or 'test_user' 
      console.log('Fetching thumbnails for user:', userId);
      
      const response = await fetch(`/api/savedThumbnails?userId=${userId}`);
      const data = await response.json();
      
      console.log('API Response:', data);
      
      if (data.success) {
        setSavedThumbnails(data.thumbnails);
        console.log('Found thumbnails:', data.thumbnails.length);
      } else {
        console.error("Failed to fetch saved thumbnails:", data.error);
      }
    } catch (error) {
      console.error("Error fetching saved thumbnails:", error);
    } finally {
      setLoadingSavedThumbnails(false);
    }
  };

  // Toggle side panel and fetch thumbnails when opening
  const toggleSidePanel = () => {
    if (!showSidePanel) {
      fetchSavedThumbnails();
    }
    setShowSidePanel(!showSidePanel);
  };

  // Delete saved thumbnail
  const deleteSavedThumbnail = async (publicId, thumbnailId) => {
    try {
      const response = await fetch(`/api/savedThumbnails`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ publicId }),
      });

      const data = await response.json();
      if (data.success) {
        setSavedThumbnails(prev => prev.filter(thumb => thumb.id !== thumbnailId));
        setSuccess("Thumbnail deleted successfully!");
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError("Failed to delete thumbnail");
        setTimeout(() => setError(""), 3000);
      }
    } catch (error) {
      console.error("Error deleting thumbnail:", error);
      setError("Failed to delete thumbnail");
      setTimeout(() => setError(""), 3000);
    }
  };

  // Share functionality
  const handleShareThumbnail = (thumbnail) => {
    setSelectedThumbnailForShare(thumbnail);
    setShowShareModal(true);
  };

  const copyThumbnailLink = async (thumbnail) => {
    const thumbnailId = thumbnail.id;
    setSharingStates(prev => ({ ...prev, [thumbnailId]: true }));
    
    try {
      const linkToCopy = thumbnail.cloudinary_url || thumbnail.url;
      await navigator.clipboard.writeText(linkToCopy);
      setSuccess("Link copied to clipboard!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
      setError("Failed to copy to clipboard");
      setTimeout(() => setError(""), 3000);
    } finally {
      setTimeout(() => {
        setSharingStates(prev => ({ ...prev, [thumbnailId]: false }));
      }, 1000);
    }
  };

  const shareViaWebShare = async (thumbnail) => {
    setSharingStates(prev => ({ ...prev, [thumbnail.id]: true }));
    
    try {
      if (navigator.share) {
        // Convert data URL to blob for sharing
        const response = await fetch(thumbnail.url);
        const blob = await response.blob();
        const file = new File([blob], `thumbnail-${thumbnail.format}-${Date.now()}.png`, { type: 'image/png' });
        
        await navigator.share({
          title: `Generated Thumbnail - ${thumbnail.formatName?.toUpperCase() || thumbnail.format}`,
          text: `Check out this ${thumbnail.dimensions} thumbnail I generated!`,
          files: [file]
        });
        
        setSuccess("Shared successfully!");
        setTimeout(() => setSuccess(""), 3000);
      } else {
        // Fallback to copying URL
        await copyThumbnailLink(thumbnail);
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error("Error sharing:", error);
        setError("Failed to share thumbnail");
        setTimeout(() => setError(""), 3000);
      }
    } finally {
      setSharingStates(prev => ({ ...prev, [thumbnail.id]: false }));
    }
  };

  const generateShareableLink = (thumbnail) => {
    // Create a shareable link with thumbnail metadata
    const baseUrl = window.location.origin;
    const shareData = btoa(JSON.stringify({
      url: thumbnail.cloudinary_url || thumbnail.url,
      format: thumbnail.formatName || thumbnail.format,
      dimensions: thumbnail.dimensions,
      description: thumbnail.description
    }));
    return `${baseUrl}/share/${shareData}`;
  };

  const handleDownload = (thumbnail, index) => {
    const link = document.createElement("a");
    link.href = thumbnail.url;
    link.download = `thumbnail-${thumbnail.format}-${Date.now()}-${
      index + 1
    }.png`;
    link.click();
  };

  const handleDownloadAll = async () => {
    if (generatedImages.length === 0) return;

    try {
      const zip = new JSZip();

      for (let i = 0; i < generatedImages.length; i++) {
        const thumbnail = generatedImages[i];
        // Convert data URL to blob
        const response = await fetch(thumbnail.url);
        const blob = await response.blob();

        const fileName = `thumbnail-${thumbnail.format}-${Date.now()}-${
          i + 1
        }.png`;
        zip.file(fileName, blob);
      }

      // Generate ZIP file
      const zipBlob = await zip.generateAsync({ type: "blob" });

      // Download ZIP file
      const link = document.createElement("a");
      link.href = URL.createObjectURL(zipBlob);
      link.download = `thumbnails-${Date.now()}.zip`;
      link.click();

      setSuccess("ZIP file downloaded successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error creating ZIP:", error);
      setError("Failed to create ZIP file");
    }
  };

  const copyToClipboard = async (content, type = "text") => {
    try {
      if (type === "image" && content.url) {
        // Copy image to clipboard
        const response = await fetch(content.url);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob }),
        ]);
        setSuccess("Image copied to clipboard!");
      } else if (type === "text") {
        // Copy text to clipboard
        await navigator.clipboard.writeText(content);
        setSuccess("Text copied to clipboard!");
      }
      setTimeout(() => setSuccess(""), 2000);
    } catch (error) {
      console.error("Clipboard error:", error);
      setError("Failed to copy to clipboard");
      setTimeout(() => setError(""), 2000);
    }
  };

  const resetAll = () => {
    setUploadedImage(null);
    setUploadedImageUrl(null);
    setText("");
    setPrompt("");
    setGeneratedImages([]);
    setEnhancedPrompts([]);
    setError("");
    setSuccess("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container max-w-3/4 mx-auto px-6 py-8 pt-28">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-center flex-1">
            <h1 className="text-4xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                AI Thumbnail Generator
              </span>
            </h1>
            <p className="text-gray-300 text-lg">
              Welcome back, {user?.firstName || "Creator"}! Transform your images
              into stunning thumbnails.
            </p>
          </div>
          
          {/* Side Panel Toggle */}
          <button
            onClick={toggleSidePanel}
            className="bg-gray-800/50 hover:bg-gray-700/50 border border-gray-600 rounded-lg p-3 transition-all duration-300 flex items-center gap-2"
            title="View Saved Thumbnails"
          >
            <History className="h-5 w-5 text-purple-400" />
            <span className="text-sm text-gray-300">Saved</span>
            {showSidePanel ? (
              <ChevronRight className="h-4 w-4 text-gray-400" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-gray-400" />
            )}
          </button>
        </div>

        {/* Notification Messages */}
        {error && (
          <div className="mb-6 p-4 bg-destructive/20 border border-destructive/30 rounded-lg flex items-center gap-3">
            <X className="h-5 w-5 text-destructive" />
            <span className="text-destructive">{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center gap-3">
            <Check className="h-5 w-5 text-green-400" />
            <span className="text-green-300">{success}</span>
          </div>
        )}

        <div className="flex flex-col gap-8">
          {/* Left Panel - Input */}
          <div className="space-y-6">
            {/* YouTube Optimization Questionnaire */}
            <div className="bg-card backdrop-blur-sm rounded-2xl p-6 border border-border">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-yellow-400" />
                YouTube Optimization{" "}
                <span className="text-sm text-muted-foreground">
                  (AI Enhancement)
                </span>
              </h2>

                <div className="space-y-6">
                  {/* Video Type */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Video Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {questionnaireOptions.videoType.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setVideoType(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all cursor-pointer ${
                            videoType === option.id
                              ? "border-yellow-500 bg-yellow-500/20"
                              : "border-border hover:border-muted-foreground"
                          }`}
                        >
                          <span className="mr-2">{option.emoji}</span>
                          {option.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mood */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Desired Mood
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {questionnaireOptions.mood.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setMood(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all cursor-pointer ${
                            mood === option.id
                              ? "border-yellow-500 bg-yellow-500/20"
                              : "border-gray-600 hover:border-gray-500"
                          }`}
                        >
                          <span className="mr-2">{option.emoji}</span>
                          {option.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Target Audience */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Target Audience
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {questionnaireOptions.targetAudience.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setTargetAudience(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all cursor-pointer ${
                            targetAudience === option.id
                              ? "border-yellow-500 bg-yellow-500/20"
                              : "border-gray-600 hover:border-gray-500"
                          }`}
                        >
                          <span className="mr-2">{option.emoji}</span>
                          {option.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Call to Action */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Call to Action Style
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {questionnaireOptions.callToAction.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setCallToAction(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all cursor-pointer ${
                            callToAction === option.id
                              ? "border-yellow-500 bg-yellow-500/20"
                              : "border-gray-600 hover:border-gray-500"
                          }`}
                        >
                          <span className="mr-2">{option.emoji}</span>
                          {option.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Scheme */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Color Scheme
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {questionnaireOptions.colorScheme.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setColorScheme(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all cursor-pointer ${
                            colorScheme === option.id
                              ? "border-yellow-500 bg-yellow-500/20"
                              : "border-gray-600 hover:border-gray-500"
                          }`}
                        >
                          <span className="mr-2">{option.emoji}</span>
                          {option.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Placement */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Text Placement
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {questionnaireOptions.textPlacement.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setTextPlacement(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all cursor-pointer ${
                            textPlacement === option.id
                              ? "border-yellow-500 bg-yellow-500/20"
                              : "border-gray-600 hover:border-gray-500"
                          }`}
                        >
                          <span className="mr-2">{option.emoji}</span>
                          {option.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <p className="text-yellow-300 text-sm">
                    🤖 <strong>AI Enhancement:</strong> These preferences help
                    OpenAI GPT-4 create optimized prompts for maximum
                    click-through rate.
                  </p>
                </div>
              </div>

            {/* Image Upload */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-purple-400" />
                Upload Image{" "}
                <span className="text-sm text-gray-400">(Optional)</span>
              </h2>

              <div className="space-y-4">
                <div
                  className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-purple-400 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploadedImageUrl ? (
                    <div className="space-y-4">
                      <img
                        src={uploadedImageUrl}
                        alt="Uploaded"
                        className="max-h-40 mx-auto rounded-lg shadow-lg"
                      />
                      <p className="text-green-400">
                        Image uploaded successfully!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium">
                          Drop your image here
                        </p>
                        <p className="text-gray-400">
                          or click to browse (Max 10MB) - Optional
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Text Input */}
            

            {/* Custom Prompt Input */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Type className="h-5 w-5 text-orange-400" />
                Custom Prompt{" "}
                <span className="text-sm text-gray-400">
                  (Optional - Overrides style)
                </span>
              </h2>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter custom instructions for AI (e.g., 'Make it look like a movie poster with dramatic lighting and bold text...')"
                className="w-full h-32 bg-gray-700/50 border border-gray-600 rounded-lg p-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                maxLength={800}
              />
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-400">
                  {prompt.length}/800 characters
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(prompt)}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPrompt("")}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                </div>
              </div>

              {/* Prompt Examples */}
              <div className="mt-4 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                <h4 className="text-orange-300 font-medium mb-2">
                  💡 Example Thumbnail Prompts:
                </h4>
                <div className="text-sm text-orange-200 space-y-1">
                  <p
                    className="cursor-pointer hover:text-orange-100 transition-colors"
                    onClick={() =>
                      setPrompt(
                        "YouTube thumbnail with a surprised person pointing at big bold glowing text, vibrant red and yellow split background, sharp contrast, and cinematic lighting for maximum clicks"
                      )
                    }
                  >
                    • "Reaction face + bold glowing text + vibrant split
                    background..."
                  </p>
                  <p
                    className="cursor-pointer hover:text-orange-100 transition-colors"
                    onClick={() =>
                      setPrompt(
                        "Thumbnail design with large readable text on left, expressive person on right, blue vs orange contrasting background, and strong spotlight effect for clarity"
                      )
                    }
                  >
                    • "Text left + person right + contrast colors..."
                  </p>
                  <p
                    className="cursor-pointer hover:text-orange-100 transition-colors"
                    onClick={() =>
                      setPrompt(
                        "Educational YouTube thumbnail with clean layout, teacher image pointing at text, bright yellow and white typography, and minimal background for professional yet eye-catching design"
                      )
                    }
                  >
                    • "Educational clean thumbnail layout..."
                  </p>
                  <p
                    className="cursor-pointer hover:text-orange-100 transition-colors"
                    onClick={() =>
                      setPrompt(
                        "Gaming thumbnail with exaggerated reaction face, glowing green score text in bold font, explosive background, and high-energy vibe"
                      )
                    }
                  >
                    • "Gaming action + glowing text + explosive energy..."
                  </p>
                  <p
                    className="cursor-pointer hover:text-orange-100 transition-colors"
                    onClick={() =>
                      setPrompt(
                        "Thumbnail in cinematic movie poster style with dramatic shadows, bold centered typography, intense expression, and high contrast lighting for instant attention"
                      )
                    }
                  >
                    • "Cinematic dramatic poster style thumbnail..."
                  </p>
                </div>
              </div>
            </div>

            {/* Style Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Palette className="h-5 w-5 text-green-400" />
                Choose Style
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {styles.map((styleOption) => (
                  <button
                    key={styleOption.id}
                    onClick={() => setStyle(styleOption.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      style === styleOption.id
                        ? "border-purple-500 bg-purple-500/20"
                        : "border-gray-600 hover:border-gray-500"
                    }`}
                  >
                    <div
                      className={`text-2xl mb-2 bg-gradient-to-r ${styleOption.color} bg-clip-text text-transparent`}
                    >
                      {styleOption.icon}
                    </div>
                    <div className="text-sm font-medium">
                      {styleOption.name}
                    </div>
                    <div className="text-xs text-gray-400">
                      {styleOption.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Format Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Monitor className="h-5 w-5 text-blue-400" />
                Format & Variant Options
              </h2>

              <div className="space-y-6">
                {/* Format Selection */}
                <div>
                  <h3 className="font-medium text-white mb-3">Choose Formats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        if (selectedFormats.includes("youtube")) {
                          setSelectedFormats(selectedFormats.filter(f => f !== "youtube"));
                        } else {
                          setSelectedFormats([...selectedFormats, "youtube"]);
                        }
                      }}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedFormats.includes("youtube")
                          ? "border-purple-500 bg-purple-500/20"
                          : "border-gray-600 hover:border-gray-500"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <Monitor className="h-5 w-5 text-purple-400" />
                        <span className="font-medium text-purple-400">YouTube Videos</span>
                        {selectedFormats.includes("youtube") && (
                          <Check className="h-4 w-4 text-green-400" />
                        )}
                      </div>
                      <p className="text-sm text-gray-400">1920x1080 (16:9)</p>
                      <p className="text-xs text-gray-500">Perfect for regular YouTube videos</p>
                    </button>

                    <button
                      onClick={() => {
                        // Check if shorts format is allowed for current plan
                        const planCheck = checkPlanLimits(currentPlan, 'format_shorts');
                        if (!planCheck.allowed) {
                          setError(planCheck.message);
                          return;
                        }
                        
                        if (selectedFormats.includes("shorts")) {
                          setSelectedFormats(selectedFormats.filter(f => f !== "shorts"));
                        } else {
                          setSelectedFormats([...selectedFormats, "shorts"]);
                        }
                      }}
                      disabled={currentPlan === 'free'}
                      className={`p-4 rounded-lg border-2 transition-all relative ${
                        selectedFormats.includes("shorts")
                          ? "border-green-500 bg-green-500/20"
                          : currentPlan === 'free' 
                            ? "border-gray-700 bg-gray-800/50 opacity-60 cursor-not-allowed"
                            : "border-gray-600 hover:border-gray-500"
                      }`}
                    >
                      {currentPlan === 'free' && (
                        <div className="absolute top-2 right-2">
                          <Crown className="h-4 w-4 text-yellow-400" />
                        </div>
                      )}
                      <div className="flex items-center gap-3 mb-2">
                        <Smartphone className="h-5 w-5 text-green-400" />
                        <span className={`font-medium ${currentPlan === 'free' ? 'text-gray-500' : 'text-green-400'}`}>
                          YouTube Shorts
                        </span>
                        {selectedFormats.includes("shorts") && (
                          <Check className="h-4 w-4 text-green-400" />
                        )}
                      </div>
                      <p className={`text-sm ${currentPlan === 'free' ? 'text-gray-600' : 'text-gray-400'}`}>
                        1080x1920 (9:16)
                      </p>
                      <p className={`text-xs ${currentPlan === 'free' ? 'text-gray-600' : 'text-gray-500'}`}>
                        {currentPlan === 'free' ? 'Pro/Premium only' : 'Perfect for YouTube Shorts'}
                      </p>
                    </button>
                  </div>

                  {/* Quick Select Buttons */}
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => setSelectedFormats(["youtube"])}
                      className="px-3 py-1 text-xs bg-purple-600/20 text-purple-400 rounded-md hover:bg-purple-600/30 transition-colors"
                    >
                      YouTube Only
                    </button>
                    <button
                      onClick={() => {
                        const planCheck = checkPlanLimits(currentPlan, 'format_shorts');
                        if (!planCheck.allowed) {
                          setError(planCheck.message);
                          return;
                        }
                        setSelectedFormats(["shorts"]);
                      }}
                      disabled={currentPlan === 'free'}
                      className={`px-3 py-1 text-xs rounded-md transition-colors ${
                        currentPlan === 'free'
                          ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                          : 'bg-green-600/20 text-green-400 hover:bg-green-600/30'
                      }`}
                    >
                      Shorts Only {currentPlan === 'free' && '🔒'}
                    </button>
                    <button
                      onClick={() => {
                        const planCheck = checkPlanLimits(currentPlan, 'format_shorts');
                        if (!planCheck.allowed) {
                          setError(planCheck.message);
                          return;
                        }
                        setSelectedFormats(["youtube", "shorts"]);
                      }}
                      disabled={currentPlan === 'free'}
                      className={`px-3 py-1 text-xs rounded-md transition-colors ${
                        currentPlan === 'free'
                          ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                          : 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30'
                      }`}
                    >
                      Both Formats {currentPlan === 'free' && '🔒'}
                    </button>
                  </div>
                </div>

                {/* Variant Count Selection */}
                <div>
                  <h3 className="font-medium text-white mb-3">
                    Number of Variants per Format
                    {currentPlan === 'free' && (
                      <span className="ml-2 text-xs text-gray-400">(Max 2 for Free plan)</span>
                    )}
                  </h3>
                  <div className="bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-300">Variants: {variantCount}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setVariantCount(Math.max(1, variantCount - 1))}
                          className="w-8 h-8 rounded-full bg-gray-600 hover:bg-gray-500 flex items-center justify-center text-white transition-colors"
                          disabled={variantCount <= 1}
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-medium text-white">{variantCount}</span>
                        <button
                          onClick={() => {
                            const maxVariants = PLAN_LIMITS[currentPlan]?.maxVariants || 2;
                            const newCount = variantCount + 1;
                            
                            if (maxVariants !== -1 && newCount > maxVariants) {
                              setError(`Your ${currentPlan} plan allows up to ${maxVariants} variants. Upgrade for more!`);
                              return;
                            }
                            
                            setVariantCount(Math.min(10, newCount));
                          }}
                          className="w-8 h-8 rounded-full bg-gray-600 hover:bg-gray-500 flex items-center justify-center text-white transition-colors"
                          disabled={
                            (currentPlan === 'free' && variantCount >= 2) ||
                            (currentPlan === 'pro' && variantCount >= 10) ||
                            variantCount >= 10
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    {/* Variant Count Presets */}
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(count => (
                        <button
                          key={count}
                          onClick={() => setVariantCount(count)}
                          className={`px-3 py-1 text-xs rounded-md transition-colors ${
                            variantCount === count
                              ? "bg-blue-600 text-white"
                              : "bg-gray-600 text-gray-300 hover:bg-gray-500"
                          }`}
                        >
                          {count}
                        </button>
                      ))}
                    </div>
                    
                    <p className="text-xs text-gray-400 mt-2">
                      Total thumbnails: {selectedFormats.length * variantCount}
                    </p>
                  </div>
                </div>

                {/* Summary */}
                {selectedFormats.length > 0 && (
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                    <h4 className="font-medium text-blue-300 mb-2">Generation Summary</h4>
                    <div className="space-y-1 text-sm">
                      {selectedFormats.includes("youtube") && (
                        <p className="text-gray-300">
                          • YouTube (16:9): {variantCount} variant{variantCount > 1 ? 's' : ''} at 1920x1080
                        </p>
                      )}
                      {selectedFormats.includes("shorts") && (
                        <p className="text-gray-300">
                          • Shorts (9:16): {variantCount} variant{variantCount > 1 ? 's' : ''} at 1080x1920
                        </p>
                      )}
                      <p className="text-blue-300 font-medium">
                        Total: {selectedFormats.length * variantCount} thumbnail{selectedFormats.length * variantCount > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Free Plan Upgrade Prompt */}
            {currentPlan === 'free' && (
              <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl p-4 border border-purple-500/20 mt-6">
                <div className="flex items-start gap-3">
                  <Crown className="h-5 w-5 text-yellow-400 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-medium text-white mb-1">Unlock Premium Features</h3>
                    <p className="text-sm text-gray-300 mb-3">
                      Get Shorts format (9:16), unlimited variants, cloud storage, and more!
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-400 mb-3">
                      <span className="bg-gray-700/50 px-2 py-1 rounded">5 thumbnails/month limit</span>
                      <span className="bg-gray-700/50 px-2 py-1 rounded">YouTube format only</span>
                      <span className="bg-gray-700/50 px-2 py-1 rounded">Max 2 variants</span>
                      <span className="bg-gray-700/50 px-2 py-1 rounded">Watermarks included</span>
                    </div>
                    <Link href="/pricing">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                        <Crown className="h-4 w-4 mr-1" />
                        Upgrade Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleGenerate}
                disabled={
                  (!uploadedImage && !text.trim() && !prompt.trim()) ||
                  isGenerating ||
                  selectedFormats.length === 0
                }
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl py-3 text-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    {isEnhancingPrompt
                      ? "Enhancing prompts with AI..."
                      : "Creating Thumbnails..."}
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Generate YouTube Thumbnail
                  </>
                )}
              </Button>

              <Button
                onClick={resetAll}
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-700 rounded-xl"
              >
                <RefreshCw className="h-5 w-5" />
              </Button>
            </div>

            {/* Help Text */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h3 className="text-blue-300 font-medium mb-2">
                � Enhanced YouTube Thumbnail Generator:
              </h3>
              <ul className="text-sm text-blue-200 space-y-1">
                <li>
                  • <strong>Upload your photo</strong> → Choose placement and
                  style preferences
                </li>
                <li>
                  • <strong>Answer questions</strong> → OpenAI enhances prompts
                  for maximum CTR
                </li>
                <li>
                  • <strong>Get multiple formats</strong> → YouTube (16:9) +
                  Shorts (9:16) ready
                </li>
                <li>
                  • <strong>Download options</strong> → Individual PNG, copy to
                  clipboard, or ZIP file
                </li>
                <li>
                  • <strong>AI Enhancement</strong> → GPT-4 optimizes prompts
                  using YouTube psychology
                </li>
                <li>
                  • <strong>Pro tip:</strong> Custom prompts skip AI enhancement
                  and go directly to generation
                </li>
              </ul>
            </div>
          </div>

          {/* Right Panel - Output */}
          <div className="space-y-6">
            {/* Generated Results */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  Generated Thumbnails
                </h2>
                {generatedImages.length > 0 && (
                  <div className="flex gap-2">
                    <Button
                      onClick={handleSaveAllThumbnails}
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      disabled={isGenerating}
                    >
                      <Cloud className="h-4 w-4 mr-1" />
                      {isGenerating ? "Saving..." : "Save All to Cloud"}
                    </Button>
                    <Button
                      onClick={handleDownloadAll}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download All ZIP
                    </Button>
                    <Button
                      onClick={() => {
                        const shareText = `Check out these ${generatedImages.length} thumbnails I generated!`;
                        const shareData = generatedImages.map(t => ({
                          url: t.url,
                          format: t.formatName || t.format,
                          dimensions: t.dimensions
                        }));
                        navigator.clipboard.writeText(`${shareText}\n\nGenerated ${generatedImages.length} thumbnails for different formats.`);
                        setSuccess("Share text copied to clipboard!");
                        setTimeout(() => setSuccess(""), 3000);
                      }}
                      size="sm"
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-gray-700"
                    >
                      <Share2 className="h-4 w-4 mr-1" />
                      Share All
                    </Button>
                  </div>
                )}
              </div>

              {generatedImages.length > 0 ? (
                <div className="space-y-6">
                  {generatedImages.map((thumbnail, index) => (
                    <div
                      key={thumbnail.id}
                      className="border border-gray-600 rounded-lg p-4 hover:border-purple-500/30 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-lg">
                            {thumbnail.format === "horizontal"
                              ? "🖥️ YouTube (16:9)"
                              : "📱 Shorts/Reels (9:16)"}
                          </h3>
                          <p className="text-sm text-gray-400">
                            {thumbnail.format === "horizontal"
                              ? "1920x1080 • Perfect for YouTube"
                              : "1080x1920 • Perfect for Shorts/Reels"}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => copyToClipboard(thumbnail, "image")}
                            size="sm"
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            title="Copy image to clipboard"
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => shareViaWebShare(thumbnail)}
                            size="sm"
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            title="Share thumbnail"
                            disabled={sharingStates[thumbnail.id]}
                          >
                            {sharingStates[thumbnail.id] ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Share2 className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            onClick={() => copyThumbnailLink(thumbnail)}
                            size="sm"
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            title="Copy link"
                            disabled={sharingStates[thumbnail.id]}
                          >
                            {sharingStates[thumbnail.id] ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            onClick={() => handleSaveThumbnail(thumbnail)}
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                            title="Save to cloud"
                            disabled={savingStates[thumbnail.id]}
                          >
                            {savingStates[thumbnail.id] ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Save className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            onClick={() => handleDownload(thumbnail, index)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                            title="Download image"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="relative group">
                        <img
                          src={thumbnail.url}
                          alt={`Generated Thumbnail ${index + 1}`}
                          className="w-full rounded-lg shadow-2xl"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                          <Button
                            onClick={() => window.open(thumbnail.url, "_blank")}
                            variant="outline"
                            className="border-white text-white hover:bg-white hover:text-black"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Full Size
                          </Button>
                        </div>
                      </div>

                      {thumbnail.description && (
                        <div className="mt-3 p-3 bg-gray-700/30 rounded-lg">
                          <p className="text-sm text-gray-300">
                            {thumbnail.description}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="aspect-video bg-gray-700/30 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600">
                  <div className="text-center text-gray-400">
                    <ImageIcon className="h-12 w-12 mx-auto mb-4" />
                    <p className="text-lg font-medium">
                      Your generated thumbnails will appear here
                    </p>
                    <p className="text-sm mt-2">
                      16:9 YouTube format (1920x1080)
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Enhanced Prompts Display */}
            {enhancedPrompts.length > 0 && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-green-400">🤖</span>
                  AI-Enhanced Prompts
                </h2>

                <div className="space-y-4">
                  {enhancedPrompts.map((prompt, index) => (
                    <div
                      key={index}
                      className="border border-gray-600 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-sm text-purple-300">
                          {index === 0
                            ? "📺 Horizontal (YouTube)"
                            : "📱 Vertical (Shorts/Reels)"}
                        </h3>
                        <Button
                          onClick={() => copyToClipboard(prompt, "text")}
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs"
                        >
                          <Copy className="h-3 w-3 mr-1" />
                          Copy
                        </Button>
                      </div>
                      {/* <p className="text-sm text-gray-300 leading-relaxed bg-gray-700/30 p-3 rounded">
                        {prompt}
                      </p> */}
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <p className="text-green-300 text-sm">
                    ✨ These prompts were enhanced by OpenAI GPT-4 for maximum
                    click-through rate and engagement
                  </p>
                </div>
              </div>
            )}

            {/* Generation History */}
            {generationHistory.length > 0 && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold mb-4">
                  📚 Recent Generations
                </h2>

                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {generationHistory.map((item) => (
                    <div
                      key={item.id}
                      className="border border-gray-600 rounded-lg p-3 hover:border-gray-500 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-medium text-gray-300">
                          {item.videoType} • {item.mood} •{" "}
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setGeneratedImages(item.thumbnails)}
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs"
                        >
                          Load
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {item.thumbnails.map((thumb, thumbIndex) => (
                          <div
                            key={thumbIndex}
                            className="relative group cursor-pointer"
                          >
                            <img
                              src={thumb.url}
                              alt={`${item.text} - ${thumb.format}`}
                              className="w-full aspect-video object-cover rounded"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded">
                              <span className="text-xs text-white font-medium">
                                {thumb.format === "horizontal"
                                  ? "16:9"
                                  : "9:16"}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2 text-xs text-gray-400 truncate">
                        "{item.text}"
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Saved Thumbnails Section */}
            {savedThumbnails.length > 0 && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Cloud className="h-5 w-5 text-blue-400" />
                  Saved to Cloud ({savedThumbnails.length})
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedThumbnails.map((thumbnail, index) => (
                    <div
                      key={`saved-${thumbnail.id}-${index}`}
                      className="border border-gray-600 rounded-lg p-3 hover:border-blue-500/30 transition-colors"
                    >
                      <div className="aspect-video bg-gray-700/30 rounded overflow-hidden mb-3">
                        <img
                          src={thumbnail.cloudinary_url || thumbnail.url}
                          alt={`Saved thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-300">
                            {thumbnail.formatName === "youtube" ? "🖥️ YouTube" : "📱 Shorts"} 
                            {thumbnail.variant && ` v${thumbnail.variant}`}
                          </span>
                          <span className="text-xs text-gray-500">
                            {thumbnail.dimensions}
                          </span>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            onClick={() => {
                              const link = document.createElement("a");
                              link.href = thumbnail.cloudinary_url || thumbnail.url;
                              link.download = `saved-thumbnail-${thumbnail.format}-${Date.now()}.png`;
                              link.click();
                            }}
                            size="sm"
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs"
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                          <Button
                            onClick={() => {
                              navigator.clipboard.writeText(thumbnail.cloudinary_url || thumbnail.url);
                              setSuccess("Link copied to clipboard!");
                              setTimeout(() => setSuccess(""), 2000);
                            }}
                            size="sm"
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs"
                            title="Copy link"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="text-blue-300 text-sm">
                    ☁️ These thumbnails are saved to your cloud storage and can be accessed from anywhere
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side Panel for Saved Thumbnails */}
      <div className={`fixed top-0 right-0 h-full bg-gray-900/95 backdrop-blur-sm border-l border-gray-700 transform transition-transform duration-300 z-50 ${
        showSidePanel ? "translate-x-0" : "translate-x-full"
      } w-96`}>
        <div className="h-full flex flex-col">
          {/* Side Panel Header */}
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <History className="h-5 w-5 text-purple-400" />
                Saved Thumbnails
              </h2>
              <button
                onClick={toggleSidePanel}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              Your previously generated thumbnails from Cloudinary
            </p>
          </div>

          {/* Side Panel Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {loadingSavedThumbnails ? (
              <div className="flex items-center justify-center h-32">
                <Loader2 className="h-6 w-6 animate-spin text-purple-400" />
                <span className="ml-2 text-gray-400">Loading saved thumbnails...</span>
              </div>
            ) : savedThumbnails.length > 0 ? (
              <div className="space-y-4">
                {savedThumbnails.map((thumbnail) => (
                  <div
                    key={thumbnail.id}
                    className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 hover:border-purple-500/30 transition-colors"
                  >
                    <div className="aspect-video bg-gray-700 rounded-md mb-3 overflow-hidden">
                      <img
                        src={thumbnail.cloudinary_url || thumbnail.url}
                        alt={thumbnail.description || "Saved thumbnail"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-purple-400">
                          {thumbnail.formatName === "youtube" ? "🖥️ YouTube" : "📱 Shorts"}
                        </span>
                        <span className="text-xs text-gray-500">
                          v{thumbnail.variant}
                        </span>
                      </div>
                      
                      <p className="text-xs text-gray-400">
                        {thumbnail.dimensions}
                      </p>
                      
                      {thumbnail.description && (
                        <p className="text-xs text-gray-300 line-clamp-2">
                          {thumbnail.description}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-2 pt-2">
                        <Button
                          onClick={() => {
                            const link = document.createElement("a");
                            link.href = thumbnail.cloudinary_url || thumbnail.url;
                            link.download = `saved-thumbnail-${thumbnail.formatName}-${Date.now()}.png`;
                            link.click();
                          }}
                          size="sm"
                          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-xs h-8"
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                        
                        <Button
                          onClick={() => {
                            navigator.clipboard.writeText(thumbnail.cloudinary_url || thumbnail.url);
                            setSuccess("Link copied!");
                            setTimeout(() => setSuccess(""), 2000);
                          }}
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs h-8 px-2"
                          title="Copy link"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        
                        <Button
                          onClick={() => shareViaWebShare(thumbnail)}
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs h-8 px-2"
                          title="Share thumbnail"
                          disabled={sharingStates[thumbnail.id]}
                        >
                          {sharingStates[thumbnail.id] ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <Share2 className="h-3 w-3" />
                          )}
                        </Button>
                        
                        <Button
                          onClick={() => deleteSavedThumbnail(thumbnail.public_id, thumbnail.id)}
                          size="sm"
                          variant="outline"
                          className="border-red-600 text-red-400 hover:bg-red-600/20 text-xs h-8 px-2"
                          title="Delete thumbnail"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Cloud className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-gray-400 font-medium mb-2">No saved thumbnails</h3>
                <p className="text-gray-500 text-sm">
                  Generate and save some thumbnails to see them here
                </p>
                <Button
                  onClick={toggleSidePanel}
                  className="mt-4 bg-purple-600 hover:bg-purple-700 text-white"
                  size="sm"
                >
                  Start Creating
                </Button>
              </div>
            )}
          </div>

          {/* Side Panel Footer */}
          {savedThumbnails.length > 0 && (
            <div className="p-4 border-t border-gray-700">
              <Button
                onClick={fetchSavedThumbnails}
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                disabled={loadingSavedThumbnails}
              >
                {loadingSavedThumbnails ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4 mr-2" />
                )}
                Refresh
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && selectedThumbnailForShare && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-2xl p-6 max-w-md w-full border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Share Thumbnail</h3>
              <Button
                onClick={() => setShowShareModal(false)}
                size="sm"
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="mb-4">
              <img
                src={selectedThumbnailForShare.url}
                alt="Thumbnail"
                className="w-full h-32 object-cover rounded-lg border border-gray-600"
              />
            </div>
            
            <div className="space-y-3">
              <div className="text-sm text-gray-400">
                {selectedThumbnailForShare.formatName?.toUpperCase() || selectedThumbnailForShare.format} • {selectedThumbnailForShare.dimensions}
              </div>
              
              <div className="space-y-2">
                <Button
                  onClick={() => shareViaWebShare(selectedThumbnailForShare)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={sharingStates[selectedThumbnailForShare.id]}
                >
                  {sharingStates[selectedThumbnailForShare.id] ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Share2 className="h-4 w-4 mr-2" />
                  )}
                  Share via System
                </Button>
                
                <Button
                  onClick={() => copyThumbnailLink(selectedThumbnailForShare)}
                  variant="outline"
                  className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                  disabled={sharingStates[selectedThumbnailForShare.id]}
                >
                  {sharingStates[selectedThumbnailForShare.id] ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  Copy Link
                </Button>
                
                <Button
                  onClick={() => copyToClipboard(selectedThumbnailForShare, "image")}
                  variant="outline"
                  className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Image
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay when side panel is open */}
      {showSidePanel && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={toggleSidePanel}
        />
      )}
    </div>
  );
};

export default Dashboard;
