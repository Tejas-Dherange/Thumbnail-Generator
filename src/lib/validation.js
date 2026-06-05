/**
 * Input Validation using Zod
 */

import { z } from 'zod';

// Thumbnail Generation - simplified schema with flexible optional fields
export const thumbnailGenerationSchema = z.object({
  text: z.string().max(500).nullable().optional(),
  prompt: z.string().max(2000).nullable().optional(),
  image: z.any().optional(),
  style: z.enum(['enhanced', 'gaming', 'tech', 'food', 'travel', 'business']),
  selectedFormats: z.array(z.enum(['youtube', 'shorts'])).min(1),
  variantCount: z.number().int().min(1).max(4),
  // Optional fields - accept any string (they're just AI hints)
  videoType: z.string().optional(),
  mood: z.string().optional(),
  targetAudience: z.string().optional(),
  callToAction: z.string().optional(),
  colorScheme: z.string().optional(),
  textPlacement: z.string().optional(),
}).refine(data => data.text || data.prompt || data.image, { 
  message: 'At least one of text, prompt, or image required' 
});

// Payment
export const createOrderSchema = z.object({
  planId: z.string().min(1),
  amount: z.number().int().positive(),
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

// User Management
export const updateUserSchema = z.object({
  email: z.string().email().optional(),
  role: z.enum(['USER', 'ADMIN', 'MODERATOR']).optional(),
  isActive: z.boolean().optional(),
  metadata: z.record(z.any()).optional(),
});

// File Upload
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export function validateImageUpload(file) {
  if (!file) return { valid: true };
  if (file.size > MAX_FILE_SIZE) return { valid: false, error: 'File must be less than 10MB' };
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return { valid: false, error: 'File must be JPEG, PNG, or WebP' };
  return { valid: true };
}

// Sanitization
export function sanitizeString(input) {
  if (typeof input !== 'string') return input;
  return input.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/\//g, '&#x2F;');
}

// FormData Parser
export async function parseThumbnailFormData(formData) {
  const data = {
    style: formData.get('style') || 'enhanced',
    selectedFormats: formData.get('selectedFormats') ? JSON.parse(formData.get('selectedFormats')) : ['youtube'],
    variantCount: parseInt(formData.get('variantCount') || '2'),
  };

  // Add optional fields if they exist
  const text = formData.get('text');
  if (text && text.trim()) data.text = text;
  
  const prompt = formData.get('prompt');
  if (prompt && prompt.trim()) data.prompt = prompt;
  
  const videoType = formData.get('videoType');
  if (videoType && videoType.trim()) data.videoType = videoType;
  
  const mood = formData.get('mood');
  if (mood && mood.trim()) data.mood = mood;
  
  const targetAudience = formData.get('targetAudience');
  if (targetAudience && targetAudience.trim()) data.targetAudience = targetAudience;
  
  const callToAction = formData.get('callToAction');
  if (callToAction && callToAction.trim()) data.callToAction = callToAction;
  
  const colorScheme = formData.get('colorScheme');
  if (colorScheme && colorScheme.trim()) data.colorScheme = colorScheme;
  
  const textPlacement = formData.get('textPlacement');
  if (textPlacement && textPlacement.trim()) data.textPlacement = textPlacement;

  const imageFile = formData.get('image');
  if (imageFile && imageFile.size > 0) {
    const validation = validateImageUpload(imageFile);
    if (!validation.valid) throw new Error(validation.error);
    data.image = imageFile;
  }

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
