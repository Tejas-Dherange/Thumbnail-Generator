import cloudinary from 'cloudinary';
import { v2 as cloudinaryV2 } from 'cloudinary';

cloudinaryV2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Accepts either a file path or a buffer
export const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    // If file is a buffer, use upload_stream
    if (Buffer.isBuffer(file)) {
      const stream = cloudinaryV2.uploader.upload_stream(
        { resource_type: "image" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(file);
    } else {
      // If file is a path, use normal upload
      cloudinaryV2.uploader.upload(file, (error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
    }
  });
};

// Upload thumbnail to Cloudinary with metadata
export const uploadThumbnail = (imageBuffer, metadata = {}) => {
  return new Promise((resolve, reject) => {
    const uploadOptions = {
      resource_type: "image",
      folder: "thumbnail-generator",
      tags: ["thumbnail", "generated"],
      context: {
        format: metadata.format || "unknown",
        variant: metadata.variant || "1",
        userId: metadata.userId || "anonymous",
        dimensions: metadata.dimensions || "unknown",
        timestamp: new Date().toISOString(),
      },
      public_id: metadata.public_id || undefined,
    };

    const stream = cloudinaryV2.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload error:', error);
          reject(error);
        } else {
          resolve({
            success: true,
            url: result.secure_url,
            public_id: result.public_id,
            asset_id: result.asset_id,
            version: result.version,
            width: result.width,
            height: result.height,
          });
        }
      }
    );
    stream.end(imageBuffer);
  });
};

// Get all uploaded thumbnails for a user
export const getUserThumbnails = async (userId, limit = 50) => {
  try {
    console.log('Searching for thumbnails with userId:', userId);
    
    // First, try to search for all thumbnails in the folder regardless of userId
    console.log('Searching for all thumbnails in folder...');
    const allThumbnailsResult = await cloudinaryV2.search
      .expression('folder:thumbnail-generator')
      .max_results(limit)
      .with_field("context")
      .execute();
    
    console.log('All thumbnails search result:', allThumbnailsResult);
    console.log('All thumbnails found:', allThumbnailsResult.resources?.length || 0);
    
    // If no thumbnails in folder, try searching without folder restriction
    if (!allThumbnailsResult.resources || allThumbnailsResult.resources.length === 0) {
      console.log('No thumbnails in folder, searching all resources with tags...');
      const taggedResult = await cloudinaryV2.search
        .expression('tags:thumbnail OR tags:generated')
        .max_results(limit)
        .with_field("context")
        .execute();
      
      console.log('Tagged search result:', taggedResult);
      
      if (taggedResult.resources && taggedResult.resources.length > 0) {
        allThumbnailsResult.resources = taggedResult.resources;
      }
    }
    
    // If still no results, search for any images (for debugging)
    if (!allThumbnailsResult.resources || allThumbnailsResult.resources.length === 0) {
      console.log('No tagged resources, searching for recent images...');
      const recentResult = await cloudinaryV2.search
        .expression('resource_type:image')
        .max_results(10)
        .with_field("context")
        .execute();
      
      console.log('Recent images search result:', recentResult);
      
      if (recentResult.resources && recentResult.resources.length > 0) {
        allThumbnailsResult.resources = recentResult.resources;
      }
    }

    return {
      success: true,
      thumbnails: (allThumbnailsResult.resources || []).map(resource => ({
        id: resource.public_id,
        public_id: resource.public_id,
        cloudinary_url: resource.secure_url,
        url: resource.secure_url,
        created_at: resource.created_at,
        format: resource.context?.format === "vertical" ? "vertical" : "horizontal",
        formatName: resource.context?.format === "vertical" ? "shorts" : "youtube",
        variant: parseInt(resource.context?.variant || 1),
        dimensions: `${resource.width}x${resource.height}`,
        description: resource.context?.description || resource.public_id || "Generated thumbnail",
        width: resource.width,
        height: resource.height,
      })),
    };
  } catch (error) {
    console.error('Error fetching user thumbnails:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

// Delete thumbnail from Cloudinary
export const deleteThumbnail = async (publicId) => {
  try {
    const result = await cloudinaryV2.uploader.destroy(publicId);
    return {
      success: result.result === 'ok',
      result: result.result,
    };
  } catch (error) {
    console.error('Error deleting thumbnail:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

export default cloudinaryV2;

