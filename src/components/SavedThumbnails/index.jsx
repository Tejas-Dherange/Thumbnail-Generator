"use client";
import React, { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { 
  Download, 
  Eye, 
  Trash2, 
  RefreshCw, 
  Image as ImageIcon,
  Calendar,
  Monitor,
  Smartphone,
  Loader2,
  X,
  ZoomIn,
  ZoomOut
} from "lucide-react";

const SavedThumbnails = () => {
  const { user } = useUser();
  const [thumbnails, setThumbnails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchThumbnails = async () => {
    setLoading(true);
    setError("");
    
    try {
      if (!user?.id) {
        setError("Please sign in to view your saved thumbnails");
        return;
      }

      // Don't pass userId in query params anymore since the API will use the authenticated user
      const response = await fetch(`/api/savedThumbnails?limit=50`);
      const data = await response.json();
      
      if (response.status === 401) {
        setError("Please sign in to view your saved thumbnails");
        return;
      }
      
      if (response.status === 403) {
        setError("Access denied - You can only view your own thumbnails");
        return;
      }
      
      if (data.success) {
        console.log('Fetched thumbnails for user:', data.userId, 'Count:', data.count);
        setThumbnails(data.thumbnails || []);
      } else {
        setError(data.error || "Failed to fetch thumbnails");
      }
    } catch (error) {
      console.error("Error fetching thumbnails:", error);
      setError("Failed to load saved thumbnails");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchThumbnails();
    } else if (user === null) {
      // User is not signed in
      setLoading(false);
      setError("Please sign in to view your saved thumbnails");
    }
    // If user is undefined, we're still loading auth state
  }, [user]);

  const handlePreview = (thumbnail) => {
    setPreviewImage(thumbnail);
    setIsZoomed(false);
  };

  const closePreview = () => {
    setPreviewImage(null);
    setIsZoomed(false);
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  const handleDownload = (thumbnail) => {
    try {
      const link = document.createElement("a");
      link.href = thumbnail.url;
      link.download = `saved-thumbnail-${thumbnail.formatName}-${thumbnail.public_id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download error:", error);
      setError("Failed to download thumbnail");
    }
  };

  const handleDelete = async (thumbnail) => {
    if (!confirm("Are you sure you want to delete this thumbnail?")) {
      return;
    }

    setDeletingId(thumbnail.public_id);
    
    try {
      const response = await fetch("/api/savedThumbnails", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publicId: thumbnail.public_id }),
      });

      const data = await response.json();
      
      if (data.success) {
        setThumbnails(prev => prev.filter(t => t.public_id !== thumbnail.public_id));
      } else {
        setError(data.error || "Failed to delete thumbnail");
      }
    } catch (error) {
      console.error("Delete error:", error);
      setError("Failed to delete thumbnail");
    } finally {
      setDeletingId(null);
    }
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
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeydown);
      document.body.style.overflow = 'unset';
    };
  }, [previewImage]);

  if (loading) {
    return (
      <div className="w-full max-w-6xl mx-auto p-6">
        <div className="text-center py-12">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-400" />
          <p className="text-gray-400">Loading your saved thumbnails...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-6xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="text-red-400 mb-4">
            <ImageIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">Error Loading Thumbnails</h3>
            <p className="mb-4">{error}</p>
          </div>
          <Button
            onClick={fetchThumbnails}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (thumbnails.length === 0 && !loading && !error) {
    return (
      <div className="w-full max-w-6xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <ImageIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No Saved Thumbnails</h3>
            <p className="mb-2">Start generating and saving thumbnails to see them here</p>
            {user?.id && (
              <p className="text-xs text-gray-500 mt-4">
                User ID: {user.id}
              </p>
            )}
          </div>
          <Button
            onClick={fetchThumbnails}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Saved Thumbnails
            </span>
          </h2>
          <p className="text-gray-400">
            {thumbnails.length} saved thumbnail{thumbnails.length !== 1 ? 's' : ''}
            {user?.id && (
              <span className="text-xs ml-2 opacity-75">
                (User: {user.id.slice(0, 8)}...)
              </span>
            )}
          </p>
        </div>
        
        <Button
          onClick={fetchThumbnails}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-700"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Thumbnails Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {thumbnails.map((thumbnail) => (
          <div
            key={thumbnail.public_id}
            className="bg-card/50 rounded-xl border border-gray-600 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
          >
            {/* Image */}
            <div className="aspect-video bg-gray-800 relative group">
              <img
                src={thumbnail.url}
                alt={thumbnail.description || "Saved thumbnail"}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              
              {/* Preview Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Button
                  onClick={() => handlePreview(thumbnail)}
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  variant="outline"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>

            {/* Thumbnail Info */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-medium text-sm flex items-center gap-2">
                    {thumbnail.formatName === "youtube" ? (
                      <>
                        <Monitor className="h-3 w-3" />
                        YouTube
                      </>
                    ) : (
                      <>
                        <Smartphone className="h-3 w-3" />
                        Shorts
                      </>
                    )}
                  </h4>
                  <p className="text-xs text-gray-400">
                    {thumbnail.dimensions}
                  </p>
                </div>
                
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {new Date(thumbnail.created_at).toLocaleDateString()}
                </div>
              </div>

              {/* Description */}
              {thumbnail.description && (
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                  {thumbnail.description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <Button
                  onClick={() => handleDownload(thumbnail)}
                  size="sm"
                  variant="outline"
                  className="border-green-600 text-green-400 hover:bg-green-600/20"
                >
                  <Download className="h-3 w-3" />
                </Button>
                
                <Button
                  onClick={() => handlePreview(thumbnail)}
                  size="sm"
                  variant="outline"
                  className="border-blue-600 text-blue-400 hover:bg-blue-600/20"
                >
                  <Eye className="h-3 w-3" />
                </Button>
                
                <Button
                  onClick={() => handleDelete(thumbnail)}
                  size="sm"
                  variant="outline"
                  className="border-red-600 text-red-400 hover:bg-red-600/20"
                  disabled={deletingId === thumbnail.public_id}
                >
                  {deletingId === thumbnail.public_id ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Trash2 className="h-3 w-3" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        ))}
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
                  {previewImage.formatName === "youtube" ? "🖥️ YouTube" : "📱 Shorts"} Thumbnail
                </h3>
                <span className="text-sm text-gray-400">
                  {previewImage.dimensions}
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
                      {previewImage.description || "Saved thumbnail"}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-300 mb-1">Details</h4>
                    <p className="text-xs text-gray-400">
                      Format: {previewImage.formatName === "youtube" ? "YouTube Video" : "YouTube Shorts"}
                      <br />
                      Dimensions: {previewImage.dimensions}
                      <br />
                      Saved: {new Date(previewImage.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-center gap-3 mt-4">
                  <Button
                    onClick={() => handleDownload(previewImage)}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  
                  <Button
                    onClick={() => handleDelete(previewImage)}
                    size="sm"
                    variant="outline"
                    className="border-red-600 text-red-400 hover:bg-red-600/20"
                    disabled={deletingId === previewImage.public_id}
                  >
                    {deletingId === previewImage.public_id ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4 mr-2" />
                    )}
                    Delete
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

export default SavedThumbnails;
