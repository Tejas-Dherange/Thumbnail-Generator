"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Download, Copy, Share2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SharePage() {
  const params = useParams();
  const [thumbnailData, setThumbnailData] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (params.shareId) {
      try {
        // Decode the share data
        const decodedData = JSON.parse(atob(params.shareId));
        setThumbnailData(decodedData);
      } catch (error) {
        console.error("Error decoding share data:", error);
        setError("Invalid share link");
      }
    }
  }, [params.shareId]);

  const handleDownload = () => {
    if (!thumbnailData) return;
    
    const link = document.createElement("a");
    link.href = thumbnailData.url;
    link.download = `shared-thumbnail-${thumbnailData.format}-${Date.now()}.png`;
    link.click();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setSuccess("Link copied to clipboard!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      setError("Failed to copy link");
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleShare = async () => {
    if (navigator.share && thumbnailData) {
      try {
        await navigator.share({
          title: `Shared Thumbnail - ${thumbnailData.format?.toUpperCase()}`,
          text: `Check out this ${thumbnailData.dimensions} thumbnail!`,
          url: window.location.href
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error("Error sharing:", error);
          handleCopyLink(); // Fallback to copying link
        }
      }
    } else {
      handleCopyLink(); // Fallback to copying link
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-4">Error</h1>
          <p className="text-gray-300 mb-6">{error}</p>
          <Link href="/dashboard">
            <Button className="bg-purple-600 hover:bg-purple-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!thumbnailData) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard">
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Shared Thumbnail
          </h1>
          <p className="text-gray-400 mt-2">
            {thumbnailData.format?.toUpperCase() || 'THUMBNAIL'} • {thumbnailData.dimensions}
          </p>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <div className="mb-6 p-4 bg-green-600/20 border border-green-600 rounded-lg text-green-300">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-600/20 border border-red-600 rounded-lg text-red-300">
            {error}
          </div>
        )}

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Thumbnail Display */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <div className="mb-4">
              <img
                src={thumbnailData.url}
                alt={thumbnailData.description || "Shared thumbnail"}
                className="w-full h-auto rounded-lg border border-gray-600 shadow-lg"
                style={{ 
                  maxHeight: thumbnailData.format === 'vertical' ? '600px' : '400px',
                  objectFit: 'contain'
                }}
              />
            </div>
            <div className="text-sm text-gray-400">
              {thumbnailData.description || "Generated thumbnail"}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Actions</h2>
            
            <div className="space-y-3">
              <Button
                onClick={handleDownload}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Thumbnail
              </Button>
              
              <Button
                onClick={handleCopyLink}
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy Share Link
              </Button>
              
              <Button
                onClick={handleShare}
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share Again
              </Button>
            </div>

            {/* Thumbnail Info */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <h3 className="font-medium mb-3 text-gray-300">Thumbnail Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Format:</span>
                  <span className="text-white">{thumbnailData.format?.toUpperCase() || 'Unknown'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Dimensions:</span>
                  <span className="text-white">{thumbnailData.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Platform:</span>
                  <span className="text-white">
                    {thumbnailData.format === 'vertical' ? 'YouTube Shorts' : 'YouTube Videos'}
                  </span>
                </div>
              </div>
            </div>

            {/* Create Your Own */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <h3 className="font-medium mb-2 text-gray-300">Create Your Own</h3>
              <p className="text-sm text-gray-400 mb-3">
                Generate amazing thumbnails like this one with our AI-powered thumbnail generator.
              </p>
              <Link href="/dashboard">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Try Thumbnail Generator
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
