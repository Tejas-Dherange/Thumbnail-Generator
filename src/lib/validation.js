/**
 * Input Validation Schemas using Zod
 * Centralizes all API input validation
 */

import { z } from 'zod';

// ============================================================================
// Thumbnail Generation Validation
// ============================================================================

export const thumbnailGenerationSchema = z.object({
  // Content inputs (at least one required)
  text: z.string().max(500, 'Text must be 500 characters or less').optional(),
  prompt: z.string().max(2000, 'Custom prompt must be 2000 characters or less').optional(),
  image: z.any().optional(), // File validation done separately
  
  // Style and format
  style: z.enum(['enhanced', 'gaming', 'tech', 'food', 'travel', 'business'], {
    errorMap: () => ({ message: 'Invalid style. Must be one of: enhanced, gaming, tech, food, travel, business' })
  }),
  
  // Format selection
  selectedFormats: z.array(z.enum(['youtube', 'shorts'])).min(1, 'Select at least one format'),
  variantCount: z.number().int().min(1).max(4, 'Variant count must be between 1 and 4'),
  
  // YouTube optimization questionnaire
  videoType: z.enum([
    'tutorial', 'gaming', 'entertainment', 'vlog', 'review', 
    'music', 'cooking', 'tech', 'business', 'educational'
  ]).optional(),
  
  mood: z.enum([
    'exciting', 'calm', 'dramatic', 'funny', 'mysterious', 
    'motivational', 'professional', 'energetic'
  ]).optional(),
  
  targetAudience: z.enum([
    'kids', 'teens', 'young-adults', 'adults', 'seniors', 'general'
  ]).optional(),
  
  callToAction: z.enum([
    'watch-now', 'dont-miss', 'amazing-results', 'mind-blown', 
    'you-wont-believe', 'ultimate-guide', 'must-see'
  ]).optional(),
  
  colorScheme: z.enum([
    'vibrant', 'neon', 'warm', 'cool', 'dark', 'pastel', 'monochrome'
  ]).optional(),
  
  textPlacement: z.enum([
    'center', 'top', 'bottom', 'left', 'right', 'corner'
  ]).optional(),
}).refine(
  data => data.text || data.prompt || data.image,
  { message: 'At least one of text, prompt, or image must be provided' }
);

// ============================================================================
// Payment Validation
// ============================================================================

export const createOrderSchema = z.object({
  planId: z.string().min(1, 'Plan ID is required'),
  amount: z.number().int().positive('Amount must be a positive integer'),
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(1, 'Razorpay order ID is required'),
  razorpay_payment_id: z.string().min(1, 'Razorpay payment ID is required'),
  razorpay_signature: z.string().min(1, 'Razorpay signature is required'),
});

// ============================================================================
// User Management Validation
// ============================================================================

export const updateUserSchema = z.object({
  email: z.string().email('Invalid email address').optional(),
  role: z.enum(['USER', 'ADMIN', 'MODERATOR']).optional(),
  isActive: z.boolean().optional(),
  metadata: z.record(z.any()).optional(),
});

// ============================================================================
// File Upload Validation
// ============================================================================

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export function validateImageUpload(file) {
  if (!file) {
    return { valid: true }; // Optional file
  }

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: 'File size must be less than 10MB'
    };
  }

  // Check file type
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'File must be a JPEG, PNG, or WebP image'
    };
  }

  return { valid: true };
}

// ============================================================================
// Sanitization Helpers
// ============================================================================

/**
 * Sanitize user input to prevent XSS
 * Basic HTML entity encoding
 */
export function sanitizeString(input) {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Validate and parse FormData for thumbnail generation
 */
export async function parseThumbnailFormData(formData) {
  const data = {
    text: formData.get('text'),
    prompt: formData.get('prompt'),
    style: formData.get('style'),
    selectedFormats: formData.get('selectedFormats') 
      ? JSON.parse(formData.get('selectedFormats'))
      : [],
    variantCount: parseInt(formData.get('variantCount') || '1'),
    
    // Optional questionnaire fields
    videoType: formData.get('videoType'),
    mood: formData.get('mood'),
    targetAudience: formData.get('targetAudience'),
    callToAction: formData.get('callToAction'),
    colorScheme: formData.get('colorScheme'),
    textPlacement: formData.get('textPlacement'),
  };

  // Validate image if present
  const imageFile = formData.get('image');
  if (imageFile && imageFile.size > 0) {
    const imageValidation = validateImageUpload(imageFile);
    if (!imageValidation.valid) {
      throw new Error(imageValidation.error);
    }
    data.image = imageFile;
  }

  // Validate with Zod
  return thumbnailGenerationSchema.parse(data);
}

export default {
  thumbnailGenerationSchema,
  createOrderSchema,
  verifyPaymentSchema,
  updateUserSchema,
  validateImageUpload,
  sanitizeString,
  parseThumbnailFormData,
};
