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
    
    if (!userId || userId === 'anonymous') {
      console.log('No valid userId provided, returning empty results');
      return {
        success: true,
        thumbnails: [],
      };
    }
    
    // Search for thumbnails with specific userId in context
    console.log('Searching for user-specific thumbnails...');
    let userThumbnailsResult;
    
    try {
      // Escape special characters in userId for Cloudinary search
      const escapedUserId = userId.replace(/[_]/g, '\\_');
      console.log('Original userId:', userId, 'Escaped userId:', escapedUserId);
      
      userThumbnailsResult = await cloudinaryV2.search
        .expression(`folder:thumbnail-generator AND context.userId:"${userId}"`)
        .max_results(limit)
        .with_field("context")
        .execute();
        
      console.log('User thumbnails search result:', userThumbnailsResult);
      console.log('User thumbnails found:', userThumbnailsResult.resources?.length || 0);
    } catch (searchError) {
      console.error('Error with context search:', searchError);
      // If the context search fails, fall back to broader search
      userThumbnailsResult = { resources: [] };
    }
    
    // If no results with context filter, try a broader search but filter results
    if (!userThumbnailsResult.resources || userThumbnailsResult.resources.length === 0) {
      console.log('No thumbnails found with context filter, trying broader search...');
      const allThumbnailsResult = await cloudinaryV2.search
        .expression('folder:thumbnail-generator')
        .max_results(limit * 2) // Get more to filter
        .with_field("context")
        .execute();
      
      console.log('All thumbnails search result:', allThumbnailsResult);
      
      // Filter results by userId
      const filteredResources = (allThumbnailsResult.resources || []).filter(resource => {
        const resourceUserId = resource.context?.userId;
        console.log(`Resource ${resource.public_id} userId: "${resourceUserId}", searching for: "${userId}"`);
        return resourceUserId === userId;
      });
      
      console.log('Filtered thumbnails for user:', filteredResources.length);
      
      // Show all available userIds for debugging
      const allUserIds = [...new Set((allThumbnailsResult.resources || []).map(r => r.context?.userId).filter(Boolean))];
      console.log('All userIds found in thumbnails:', allUserIds);
      
      userThumbnailsResult.resources = filteredResources.slice(0, limit);
    }

    return {
      success: true,
      thumbnails: (userThumbnailsResult.resources || [])
        .map(resource => ({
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
          userId: resource.context?.userId, // Include userId for verification
        }))
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at)), // Sort by newest first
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

