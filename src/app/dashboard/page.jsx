"use client";
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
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
  Copy,
  Share2,
  Settings,
  FileArchive,
  Monitor,
  Smartphone
} from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import JSZip from 'jszip';

const Dashboard = () => {
  const { user } = useUser();
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [text, setText] = useState('');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('enhanced');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [enhancedPrompts, setEnhancedPrompts] = useState([]);
  const [generationHistory, setGenerationHistory] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [generateBothFormats, setGenerateBothFormats] = useState(true);
  
  // YouTube questionnaire states
  const [videoType, setVideoType] = useState('tutorial');
  const [mood, setMood] = useState('exciting');
  const [targetAudience, setTargetAudience] = useState('general');
  const [callToAction, setCallToAction] = useState('watch now');
  const [colorScheme, setColorScheme] = useState('vibrant');
  const [textPlacement, setTextPlacement] = useState('center');
  
  const fileInputRef = useRef(null);

  const styles = [
    { id: 'enhanced', name: 'Enhanced', description: 'Professional & vibrant', icon: '✨', color: 'from-purple-500 to-pink-500' },
    { id: 'gaming', name: 'Gaming', description: 'Bold & energetic', icon: '🎮', color: 'from-green-500 to-blue-500' },
    { id: 'tech', name: 'Tech', description: 'Modern & sleek', icon: '💻', color: 'from-blue-500 to-cyan-500' },
    { id: 'food', name: 'Food', description: 'Appetizing & vibrant', icon: '🍕', color: 'from-orange-500 to-red-500' },
    { id: 'travel', name: 'Travel', description: 'Inspiring & beautiful', icon: '✈️', color: 'from-teal-500 to-green-500' },
    { id: 'business', name: 'Business', description: 'Professional & clean', icon: '💼', color: 'from-gray-500 to-blue-500' }
  ];

  // YouTube questionnaire options
  const questionnaireOptions = {
    videoType: [
      { id: 'tutorial', name: 'Tutorial/How-to', emoji: '📚' },
      { id: 'entertainment', name: 'Entertainment', emoji: '🎭' },
      { id: 'gaming', name: 'Gaming', emoji: '🎮' },
      { id: 'vlog', name: 'Vlog/Lifestyle', emoji: '📸' },
      { id: 'review', name: 'Product Review', emoji: '⭐' },
      { id: 'music', name: 'Music/Dance', emoji: '🎵' },
      { id: 'cooking', name: 'Cooking/Food', emoji: '👨‍🍳' },
      { id: 'tech', name: 'Tech/Science', emoji: '🔬' }
    ],
    mood: [
      { id: 'exciting', name: 'Exciting', emoji: '🔥' },
      { id: 'calm', name: 'Calm & Peaceful', emoji: '🌸' },
      { id: 'dramatic', name: 'Dramatic', emoji: '⚡' },
      { id: 'funny', name: 'Funny & Quirky', emoji: '😂' },
      { id: 'mysterious', name: 'Mysterious', emoji: '🔮' },
      { id: 'motivational', name: 'Motivational', emoji: '💪' }
    ],
    targetAudience: [
      { id: 'kids', name: 'Kids (5-12)', emoji: '🧒' },
      { id: 'teens', name: 'Teens (13-17)', emoji: '👦' },
      { id: 'young-adults', name: 'Young Adults (18-25)', emoji: '👨' },
      { id: 'adults', name: 'Adults (26-40)', emoji: '👩' },
      { id: 'general', name: 'General Audience', emoji: '👥' }
    ],
    callToAction: [
      { id: 'watch now', name: 'Watch Now!', emoji: '▶️' },
      { id: 'dont miss', name: 'Don\'t Miss This!', emoji: '⚠️' },
      { id: 'amazing results', name: 'Amazing Results!', emoji: '🤩' },
      { id: 'mind blown', name: 'Mind = Blown', emoji: '🤯' },
      { id: 'you wont believe', name: 'You Won\'t Believe...', emoji: '😱' },
      { id: 'ultimate guide', name: 'Ultimate Guide', emoji: '📖' }
    ],
    colorScheme: [
      { id: 'vibrant', name: 'Vibrant & Bold', emoji: '🌈' },
      { id: 'neon', name: 'Neon & Electric', emoji: '⚡' },
      { id: 'warm', name: 'Warm & Cozy', emoji: '🔥' },
      { id: 'cool', name: 'Cool & Fresh', emoji: '❄️' },
      { id: 'dark', name: 'Dark & Moody', emoji: '🌙' },
      { id: 'pastel', name: 'Soft & Pastel', emoji: '🌸' }
    ],
    textPlacement: [
      { id: 'center', name: 'Center Focus', emoji: '🎯' },
      { id: 'top', name: 'Top Bold', emoji: '⬆️' },
      { id: 'bottom', name: 'Bottom Impact', emoji: '⬇️' },
      { id: 'side', name: 'Side Dynamic', emoji: '↔️' },
      { id: 'corner', name: 'Corner Accent', emoji: '📐' }
    ]
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        setError('Image size should be less than 10MB');
        return;
      }
      
      setUploadedImage(file);
      const imageUrl = URL.createObjectURL(file);
      setUploadedImageUrl(imageUrl);
      setError('');
      setSuccess('Image uploaded successfully!');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const handleGenerate = async () => {
    // Check if we have at least one input
    if (!uploadedImage && !text.trim() && !prompt.trim()) {
      setError('Please upload an image, enter text, or provide a custom prompt');
      return;
    }

    setIsGenerating(true);
    setIsEnhancingPrompt(!prompt.trim()); // Only show enhancing message if we're using AI enhancement
    setError('');
    setEnhancedPrompts([]);
    
    const formData = new FormData();
    
    // Add image if available
    if (uploadedImage) {
      formData.append('image', uploadedImage);
    }
    
    // Add text if available
    if (text.trim()) {
      formData.append('text', text);
    }
    
    // Add custom prompt if available
    if (prompt.trim()) {
      formData.append('prompt', prompt);
    }
    
    // Add style and format preferences
    formData.append('style', style);
    formData.append('generateBothFormats', generateBothFormats.toString());
    
    // Add questionnaire responses for AI enhancement
    formData.append('videoType', videoType);
    formData.append('mood', mood);
    formData.append('targetAudience', targetAudience);
    formData.append('callToAction', callToAction);
    formData.append('colorScheme', colorScheme);
    formData.append('textPlacement', textPlacement);

    try {
      const response = await fetch('/api/generateThumbnails', {
        method: 'POST',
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
        setGenerationHistory(prev => [
          {
            id: Date.now(),
            thumbnails: data.thumbnails,
            text: text || 'Image enhancement',
            style: style,
            videoType: videoType,
            mood: mood,
            inputType: data.inputType,
            timestamp: new Date().toISOString()
          },
          ...prev.slice(0, 9) // Keep only last 10 generations
        ]);
        
        const formatMessage = generateBothFormats 
          ? `${data.totalGenerated} thumbnails generated (Horizontal + Vertical)!`
          : `Thumbnail generated successfully!`;
        
        setSuccess(formatMessage);
        setTimeout(() => setSuccess(''), 4000);
      } else {
        setError(data.error || 'Failed to generate thumbnails');
      }
    } catch (error) {
      console.error('Generation error:', error);
      setError('Network error. Please try again.');
    } finally {
      setIsGenerating(false);
      setIsEnhancingPrompt(false);
    }
  };

  const handleDownload = (thumbnail, index) => {
    const link = document.createElement('a');
    link.href = thumbnail.url;
    link.download = `thumbnail-${thumbnail.format}-${Date.now()}-${index + 1}.png`;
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
        
        const fileName = `thumbnail-${thumbnail.format}-${Date.now()}-${i + 1}.png`;
        zip.file(fileName, blob);
      }
      
      // Generate ZIP file
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      
      // Download ZIP file
      const link = document.createElement('a');
      link.href = URL.createObjectURL(zipBlob);
      link.download = `thumbnails-${Date.now()}.zip`;
      link.click();
      
      setSuccess('ZIP file downloaded successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error creating ZIP:', error);
      setError('Failed to create ZIP file');
    }
  };

  const copyToClipboard = async (content, type = 'text') => {
    try {
      if (type === 'image' && content.url) {
        // Copy image to clipboard
        const response = await fetch(content.url);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob })
        ]);
        setSuccess('Image copied to clipboard!');
      } else if (type === 'text') {
        // Copy text to clipboard
        await navigator.clipboard.writeText(content);
        setSuccess('Text copied to clipboard!');
      }
      setTimeout(() => setSuccess(''), 2000);
    } catch (error) {
      console.error('Clipboard error:', error);
      setError('Failed to copy to clipboard');
      setTimeout(() => setError(''), 2000);
    }
  };

  const resetAll = () => {
    setUploadedImage(null);
    setUploadedImageUrl(null);
    setText('');
    setPrompt('');
    setGeneratedImages([]);
    setEnhancedPrompts([]);
    setError('');
    setSuccess('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white pt-20">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              AI Thumbnail Generator
            </span>
          </h1>
          <p className="text-gray-300 text-lg">
            Welcome back, {user?.firstName || 'Creator'}! Transform your images into stunning thumbnails.
          </p>
        </div>

        {/* Notification Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center gap-3">
            <X className="h-5 w-5 text-red-400" />
            <span className="text-red-300">{error}</span>
          </div>
        )}
        
        {success && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center gap-3">
            <Check className="h-5 w-5 text-green-400" />
            <span className="text-green-300">{success}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Input */}
          <div className="space-y-6">
            {/* Format Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-cyan-400" />
                Generation Options
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                      <Monitor className="h-5 w-5 text-blue-400" />
                      <Smartphone className="h-5 w-5 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-medium">Generate Both Formats</h3>
                      <p className="text-sm text-gray-400">YouTube (16:9) + Shorts/Reels (9:16)</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => setGenerateBothFormats(!generateBothFormats)}
                    variant={generateBothFormats ? "default" : "outline"}
                    className={generateBothFormats ? "bg-purple-600 hover:bg-purple-700" : "border-gray-600 text-gray-300 hover:bg-gray-700"}
                  >
                    {generateBothFormats ? 'Both Formats' : 'Horizontal Only'}
                  </Button>
                </div>
                
                <div className="text-sm text-gray-400 bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                  <strong className="text-cyan-300">💡 Tip:</strong> Generating both formats gives you thumbnails optimized for YouTube videos AND Shorts/Reels.
                </div>
              </div>
            </div>

            {/* YouTube Optimization Questionnaire */}
            {!prompt.trim() && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-400" />
                  YouTube Optimization <span className="text-sm text-gray-400">(AI Enhancement)</span>
                </h2>
                
                <div className="space-y-6">
                  {/* Video Type */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Video Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {questionnaireOptions.videoType.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setVideoType(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all ${
                            videoType === option.id
                              ? 'border-yellow-500 bg-yellow-500/20'
                              : 'border-gray-600 hover:border-gray-500'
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
                    <label className="block text-sm font-medium mb-2">Desired Mood</label>
                    <div className="grid grid-cols-3 gap-2">
                      {questionnaireOptions.mood.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setMood(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all ${
                            mood === option.id
                              ? 'border-yellow-500 bg-yellow-500/20'
                              : 'border-gray-600 hover:border-gray-500'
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
                    <label className="block text-sm font-medium mb-2">Target Audience</label>
                    <div className="grid grid-cols-2 gap-2">
                      {questionnaireOptions.targetAudience.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setTargetAudience(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all ${
                            targetAudience === option.id
                              ? 'border-yellow-500 bg-yellow-500/20'
                              : 'border-gray-600 hover:border-gray-500'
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
                    <label className="block text-sm font-medium mb-2">Call to Action Style</label>
                    <div className="grid grid-cols-2 gap-2">
                      {questionnaireOptions.callToAction.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setCallToAction(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all ${
                            callToAction === option.id
                              ? 'border-yellow-500 bg-yellow-500/20'
                              : 'border-gray-600 hover:border-gray-500'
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
                    <label className="block text-sm font-medium mb-2">Color Scheme</label>
                    <div className="grid grid-cols-3 gap-2">
                      {questionnaireOptions.colorScheme.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setColorScheme(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all ${
                            colorScheme === option.id
                              ? 'border-yellow-500 bg-yellow-500/20'
                              : 'border-gray-600 hover:border-gray-500'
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
                    <label className="block text-sm font-medium mb-2">Text Placement</label>
                    <div className="grid grid-cols-3 gap-2">
                      {questionnaireOptions.textPlacement.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setTextPlacement(option.id)}
                          className={`p-3 rounded-lg border-2 text-sm transition-all ${
                            textPlacement === option.id
                              ? 'border-yellow-500 bg-yellow-500/20'
                              : 'border-gray-600 hover:border-gray-500'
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
                    🤖 <strong>AI Enhancement:</strong> These preferences help OpenAI GPT-4 create optimized prompts for maximum click-through rate.
                  </p>
                </div>
              </div>
            )}

            {/* Image Upload */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-purple-400" />
                Upload Image <span className="text-sm text-gray-400">(Optional)</span>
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
                      <p className="text-green-400">Image uploaded successfully!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium">Drop your image here</p>
                        <p className="text-gray-400">or click to browse (Max 10MB) - Optional</p>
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
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Type className="h-5 w-5 text-blue-400" />
                Thumbnail Text <span className="text-sm text-gray-400">(Optional)</span>
              </h2>
              
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter your thumbnail title, description, or leave empty to enhance uploaded image..."
                className="w-full h-32 bg-gray-700/50 border border-gray-600 rounded-lg p-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                maxLength={200}
              />
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-400">
                  {text.length}/200 characters
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(text)}
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  <Copy className="h-4 w-4 mr-1" />
                  Copy
                </Button>
              </div>
              
              {/* Input Type Indicator */}
              <div className="mt-3 p-3 bg-gray-700/30 rounded-lg">
                <p className="text-sm text-gray-300">
                  <strong>Input Mode:</strong> {' '}
                  {uploadedImage && text ? (
                    <span className="text-green-400">Image + Text (Enhanced)</span>
                  ) : uploadedImage ? (
                    <span className="text-blue-400">Image Only (Enhancement)</span>
                  ) : text ? (
                    <span className="text-purple-400">Text Only (Generation)</span>
                  ) : (
                    <span className="text-gray-400">No input provided</span>
                  )}
                </p>
              </div>
            </div>

            {/* Custom Prompt Input */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Type className="h-5 w-5 text-orange-400" />
                Custom Prompt <span className="text-sm text-gray-400">(Optional - Overrides style)</span>
              </h2>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter custom instructions for AI (e.g., 'Make it look like a movie poster with dramatic lighting and bold text...')"
                className="w-full h-32 bg-gray-700/50 border border-gray-600 rounded-lg p-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                maxLength={500}
              />
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-400">
                  {prompt.length}/500 characters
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
                    onClick={() => setPrompt('')}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                </div>
              </div>
              
              {/* Prompt Examples */}
              <div className="mt-4 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                <h4 className="text-orange-300 font-medium mb-2">💡 Example Prompts:</h4>
                <div className="text-sm text-orange-200 space-y-1">
                  <p className="cursor-pointer hover:text-orange-100 transition-colors" 
                     onClick={() => setPrompt('Transform this into a cinematic movie poster style thumbnail with dramatic lighting, bold typography, and action-packed composition')}>
                    • "Transform this into a cinematic movie poster style..."
                  </p>
                  <p className="cursor-pointer hover:text-orange-100 transition-colors"
                     onClick={() => setPrompt('Create a neon cyberpunk aesthetic with glowing effects, purple and blue colors, and futuristic elements')}>
                    • "Create a neon cyberpunk aesthetic with glowing effects..."
                  </p>
                  <p className="cursor-pointer hover:text-orange-100 transition-colors"
                     onClick={() => setPrompt('Make it look like a vintage retro poster from the 1980s with bright colors and retro typography')}>
                    • "Make it look like a vintage retro poster from the 1980s..."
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
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                  >
                    <div className={`text-2xl mb-2 bg-gradient-to-r ${styleOption.color} bg-clip-text text-transparent`}>
                      {styleOption.icon}
                    </div>
                    <div className="text-sm font-medium">{styleOption.name}</div>
                    <div className="text-xs text-gray-400">{styleOption.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleGenerate}
                disabled={(!uploadedImage && !text.trim() && !prompt.trim()) || isGenerating}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl py-3 text-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    {isEnhancingPrompt ? 'Enhancing prompts with AI...' : 'Creating Thumbnails...'}
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Generate {generateBothFormats ? '2' : '1'} Thumbnail{generateBothFormats ? 's' : ''}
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
              <h3 className="text-blue-300 font-medium mb-2">� Enhanced YouTube Thumbnail Generator:</h3>
              <ul className="text-sm text-blue-200 space-y-1">
                <li>• <strong>Upload your photo</strong> → Choose placement and style preferences</li>
                <li>• <strong>Answer questions</strong> → OpenAI enhances prompts for maximum CTR</li>
                <li>• <strong>Get multiple formats</strong> → YouTube (16:9) + Shorts (9:16) ready</li>
                <li>• <strong>Download options</strong> → Individual PNG, copy to clipboard, or ZIP file</li>
                <li>• <strong>AI Enhancement</strong> → GPT-4 optimizes prompts using YouTube psychology</li>
                <li>• <strong>Pro tip:</strong> Custom prompts skip AI enhancement and go directly to generation</li>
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
                      onClick={handleDownloadAll}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download All ZIP
                    </Button>
                  </div>
                )}
              </div>
              
              {generatedImages.length > 0 ? (
                <div className="space-y-6">
                  {generatedImages.map((thumbnail, index) => (
                    <div key={thumbnail.id} className="border border-gray-600 rounded-lg p-4 hover:border-purple-500/30 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-lg">
                            {thumbnail.format === 'horizontal' ? '🖥️ YouTube (16:9)' : '📱 Shorts/Reels (9:16)'}
                          </h3>
                          <p className="text-sm text-gray-400">
                            {thumbnail.format === 'horizontal' ? '1920x1080 • Perfect for YouTube' : '1080x1920 • Perfect for Shorts/Reels'}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => copyToClipboard(thumbnail, 'image')}
                            size="sm"
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            title="Copy image to clipboard"
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => {
                              const link = document.createElement('a');
                              link.href = thumbnail.url;
                              navigator.clipboard.writeText(link.href);
                              setSuccess('Share link copied to clipboard!');
                              setTimeout(() => setSuccess(''), 2000);
                            }}
                            size="sm"
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            title="Copy share link"
                          >
                            <Share2 className="h-4 w-4" />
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
                            onClick={() => window.open(thumbnail.url, '_blank')}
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
                          <p className="text-sm text-gray-300">{thumbnail.description}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="aspect-video bg-gray-700/30 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600">
                  <div className="text-center text-gray-400">
                    <ImageIcon className="h-12 w-12 mx-auto mb-4" />
                    <p className="text-lg font-medium">Your generated thumbnails will appear here</p>
                    <p className="text-sm mt-2">
                      {generateBothFormats ? 'Both horizontal and vertical formats' : 'Horizontal format only'}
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
                    <div key={index} className="border border-gray-600 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-sm text-purple-300">
                          {index === 0 ? '📺 Horizontal (YouTube)' : '📱 Vertical (Shorts/Reels)'}
                        </h3>
                        <Button
                          onClick={() => copyToClipboard(prompt, 'text')}
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs"
                        >
                          <Copy className="h-3 w-3 mr-1" />
                          Copy
                        </Button>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed bg-gray-700/30 p-3 rounded">
                        {prompt}
                      </p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <p className="text-green-300 text-sm">
                    ✨ These prompts were enhanced by OpenAI GPT-4 for maximum click-through rate and engagement
                  </p>
                </div>
              </div>
            )}

            {/* Generation History */}
            {generationHistory.length > 0 && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold mb-4">📚 Recent Generations</h2>
                
                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {generationHistory.map((item) => (
                    <div
                      key={item.id}
                      className="border border-gray-600 rounded-lg p-3 hover:border-gray-500 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-medium text-gray-300">
                          {item.videoType} • {item.mood} • {new Date(item.timestamp).toLocaleTimeString()}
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
                          <div key={thumbIndex} className="relative group cursor-pointer">
                            <img
                              src={thumb.url}
                              alt={`${item.text} - ${thumb.format}`}
                              className="w-full aspect-video object-cover rounded"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded">
                              <span className="text-xs text-white font-medium">
                                {thumb.format === 'horizontal' ? '16:9' : '9:16'}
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
