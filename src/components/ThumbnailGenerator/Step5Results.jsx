"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Download, 
  Eye, 
  Save, 
  Share2, 
  RefreshCw, 
  ArrowLeft,
  Loader2,
  Check,
  Copy,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut
} from "lucide-react";

const Step5Results = ({ 
  generatedImages,
  onDownload,
  onSave,
  onShare,
  onPreview,
  onNewGeneration,
  onPrev,
  savingStates = {},
  sharingStates = {}
}) => {
  const [previewImage, setPreviewImage] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const handlePreview = (image) => {
    setPreviewImage(image);
    setIsZoomed(false);
  };

  const closePreview = () => {
    setPreviewImage(null);
    setIsZoomed(false);
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  // Handle keyboard events for the modal
  useEffect(() => {
    const handleKeydown = (e) => {
      if (previewImage && e.key === 'Escape') {
        closePreview();
      }
    };

    if (previewImage) {
      document.addEventListener('keydown', handleKeydown);
      // Prevent background scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeydown);
      document.body.style.overflow = 'unset';
    };
  }, [previewImage]);

  const handleDownloadAll = async () => {
    for (const image of generatedImages) {
      await onDownload(image);
    }
  };

  if (!generatedImages || generatedImages.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto text-center py-12">
        <div className="text-gray-400 mb-4">
          <RefreshCw className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">No thumbnails generated yet</h3>
          <p>Complete the previous steps to generate your thumbnails</p>
        </div>
        <Button
          onClick={onPrev}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-700"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Your Thumbnails Are Ready!
          </span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base mb-4">
          {generatedImages.length} thumbnail{generatedImages.length > 1 ? 's' : ''} generated successfully
        </p>
        
        {/* Batch Actions */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <Button
            onClick={handleDownloadAll}
            className="bg-green-600 hover:bg-green-700 text-white"
            size="sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Download All
          </Button>
          
          <Button
            onClick={onNewGeneration}
            variant="outline"
            className="border-purple-500 text-purple-400 hover:bg-purple-500/10"
            size="sm"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Generate New
          </Button>
        </div>
      </div>

      {/* Thumbnails Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {generatedImages.map((image, index) => (
          <div
            key={image.id || index}
            className="bg-card/50 rounded-xl border border-gray-600 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
          >
            {/* Image */}
            <div className="aspect-video bg-gray-800 relative group">
              <img
                src={image.url}
                alt={image.description || `Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Preview Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Button
                  onClick={() => handlePreview(image)}
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  variant="outline"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>

            {/* Image Info */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-medium text-sm">
                    {image.formatName === "youtube" ? "🖥️ YouTube" : "📱 Shorts"}
                  </h4>
                  <p className="text-xs text-gray-400">
                    Variant {image.variant} • {image.dimensions}
                  </p>
                </div>
                
                {image.enhanced && (
                  <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs">
                    AI Enhanced
                  </span>
                )}
              </div>

              {/* Description */}
              {image.description && (
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                  {image.description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <Button
                  onClick={() => onDownload(image)}
                  size="sm"
                  variant="outline"
                  className="border-green-600 text-green-400 hover:bg-green-600/20"
                >
                  <Download className="h-3 w-3" />
                </Button>
                
                <Button
                  onClick={() => onSave(image)}
                  size="sm"
                  variant="outline"
                  className="border-blue-600 text-blue-400 hover:bg-blue-600/20"
                  disabled={savingStates[image.id]}
                >
                  {savingStates[image.id] ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Save className="h-3 w-3" />
                  )}
                </Button>
                
                <Button
                  onClick={() => onShare(image)}
                  size="sm"
                  variant="outline"
                  className="border-purple-600 text-purple-400 hover:bg-purple-600/20"
                  disabled={sharingStates[image.id]}
                >
                  {sharingStates[image.id] ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Share2 className="h-3 w-3" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button
          onClick={onPrev}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-700 px-6 py-3 rounded-xl"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Settings
        </Button>

        <Button
          onClick={onNewGeneration}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-medium shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
        >
          <RefreshCw className="h-5 w-5 mr-2" />
          Generate More
        </Button>
      </div>

      {/* Preview Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closePreview}
        >
          <div 
            className="relative max-w-7xl max-h-[90vh] mx-4 bg-gray-900 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <div className="flex items-center space-x-3">
                <h3 className="text-lg font-semibold text-white">
                  {previewImage.formatName === "youtube" ? "🖥️ YouTube" : "📱 Shorts"} Thumbnail Preview
                </h3>
                <span className="text-sm text-gray-400">
                  Variant {previewImage.variant} • {previewImage.dimensions}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  onClick={toggleZoom}
                  size="sm"
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  {isZoomed ? (
                    <ZoomOut className="h-4 w-4" />
                  ) : (
                    <ZoomIn className="h-4 w-4" />
                  )}
                </Button>
                
                <Button
                  onClick={closePreview}
                  size="sm"
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-4">
              <div className={`transition-all duration-300 ${isZoomed ? 'transform scale-110' : ''}`}>
                <img
                  src={previewImage.url}
                  alt={previewImage.description || "Thumbnail preview"}
                  className="max-w-full max-h-[70vh] object-contain mx-auto rounded-lg"
                  onError={(e) => {
                    console.error('Image failed to load:', previewImage.url);
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              
              {/* Image Info */}
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-1">Description</h4>
                    <p className="text-xs text-gray-400">
                      {previewImage.description || "AI-generated thumbnail"}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-1">Format Details</h4>
                    <p className="text-xs text-gray-400">
                      {previewImage.formatName === "youtube" ? "YouTube Video Thumbnail" : "YouTube Shorts Thumbnail"}
                      <br />
                      Dimensions: {previewImage.dimensions}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-center gap-3 mt-4">
                  <Button
                    onClick={() => onDownload(previewImage)}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  
                  <Button
                    onClick={() => onSave(previewImage)}
                    size="sm"
                    variant="outline"
                    className="border-blue-600 text-blue-400 hover:bg-blue-600/20"
                    disabled={savingStates[previewImage.id]}
                  >
                    {savingStates[previewImage.id] ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4 mr-2" />
                    )}
                    Save
                  </Button>
                  
                  <Button
                    onClick={() => onShare(previewImage)}
                    size="sm"
                    variant="outline"
                    className="border-purple-600 text-purple-400 hover:bg-purple-600/20"
                    disabled={sharingStates[previewImage.id]}
                  >
                    {sharingStates[previewImage.id] ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Share2 className="h-4 w-4 mr-2" />
                    )}
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Step5Results;
