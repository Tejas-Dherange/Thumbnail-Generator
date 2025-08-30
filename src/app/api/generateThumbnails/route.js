import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import { NextResponse } from "next/server";

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
  try {
    const formData = await request.formData();
    const image = formData.get('image');
    const text = formData.get('text');
    const customPrompt = formData.get('prompt');
    const style = formData.get('style') || 'enhanced';
    const generateBothFormats = formData.get('generateBothFormats') === 'true';
    const videoType = formData.get('videoType');
    const mood = formData.get('mood');
    const targetAudience = formData.get('targetAudience');
    const callToAction = formData.get('callToAction');
    const colorScheme = formData.get('colorScheme');
    const textPlacement = formData.get('textPlacement');
    
    // Enhanced validation
    if (!image && !text && !customPrompt) {
      return NextResponse.json(
        { error: 'Either image, text, or custom prompt is required' },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);
    
    let base64Image = null;
    let mimeType = null;

    // Process uploaded image
    if (image) {
      const imageBuffer = await image.arrayBuffer();
      base64Image = Buffer.from(imageBuffer).toString("base64");
      mimeType = image.type;
    }

    let enhancedPrompts = [];
    let finalPrompts = [];

    // If custom prompt is provided, use it directly without enhancement
    if (customPrompt && customPrompt.trim()) {
      const customPromptText = customPrompt.trim();
      finalPrompts = generateBothFormats 
        ? [customPromptText, customPromptText] 
        : [customPromptText];
    } else {
      // Use OpenAI to enhance prompts based on questionnaire responses
      try {
        const baseContext = text || 'Image enhancement for thumbnail';
        
        // Create context for OpenAI enhancement
        const enhancementContext = {
          content: baseContext,
          videoType: videoType || 'general',
          mood: mood || 'engaging',
          targetAudience: targetAudience || 'general audience',
          callToAction: callToAction || 'click to watch',
          colorScheme: colorScheme || 'vibrant',
          textPlacement: textPlacement || 'center',
          hasImage: !!image,
          style: style
        };

        // Enhanced prompts for YouTube psychology and engagement
        const horizontalPrompt = await generateEnhancedPrompt(enhancementContext, 'horizontal');
        enhancedPrompts.push(horizontalPrompt);
        finalPrompts.push(horizontalPrompt);

        if (generateBothFormats) {
          const verticalPrompt = await generateEnhancedPrompt(enhancementContext, 'vertical');
          enhancedPrompts.push(verticalPrompt);
          finalPrompts.push(verticalPrompt);
        }
      } catch (openaiError) {
        console.error('OpenAI enhancement failed, using fallback prompts:', openaiError);
        
        // Fallback to template-based prompts if OpenAI fails
        const fallbackPrompts = generateFallbackPrompts(text, style, image, {
          videoType, mood, targetAudience, callToAction, colorScheme, textPlacement
        });
        
        finalPrompts = generateBothFormats ? fallbackPrompts : [fallbackPrompts[0]];
      }
    }

    // Generate thumbnails for each format
    const generatedThumbnails = [];
    const formats = generateBothFormats ? ['horizontal', 'vertical'] : ['horizontal'];

    for (let i = 0; i < finalPrompts.length; i++) {
      const prompt = finalPrompts[i];
      const format = formats[i];
      
      try {
        const thumbnail = await generateSingleThumbnail(
          ai, 
          prompt, 
          base64Image, 
          mimeType, 
          format,
          text
        );
        
        if (thumbnail) {
          generatedThumbnails.push({
            id: `thumbnail_${format}_${Date.now()}_${i}`,
            url: `data:image/png;base64,${thumbnail.imageData}`,
            imageData: thumbnail.imageData,
            description: thumbnail.description,
            format: format,
            prompt: prompt,
            dimensions: format === 'horizontal' ? '1920x1080' : '1080x1920'
          });
        }
      } catch (error) {
        console.error(`Error generating ${format} thumbnail:`, error);
        // Continue with other formats even if one fails
      }
    }

    if (generatedThumbnails.length === 0) {
      return NextResponse.json({
        success: false,
        error: 'Failed to generate any thumbnails'
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      thumbnails: generatedThumbnails,
      enhancedPrompts: enhancedPrompts,
      originalText: text || 'Image enhancement',
      style: style,
      inputType: customPrompt ? 'custom' : (image && text ? 'both' : image ? 'image' : 'text'),
      generatedFormats: formats,
      totalGenerated: generatedThumbnails.length
    });

  } catch (error) {
    console.error('Error in thumbnail generation:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to generate thumbnails', 
        details: error.message 
      },
      { status: 500 }
    );
  }
}

// Enhanced prompt generation using OpenAI GPT-4
async function generateEnhancedPrompt(context, format) {
  const systemPrompt = `You are an expert YouTube thumbnail prompt engineer who understands what makes thumbnails get clicks. Your job is to create detailed, specific prompts for AI image generation that will result in high-performing thumbnails.

Key principles for high-CTR thumbnails:
1. Clear, readable text that pops
2. High contrast and vibrant colors
3. Emotional expressions and reactions
4. Clear focal points
5. Professional yet eye-catching design
6. Format-specific optimization

Context: ${JSON.stringify(context, null, 2)}
Format: ${format} (${format === 'horizontal' ? '16:9 aspect ratio for YouTube' : '9:16 aspect ratio for Shorts/Reels'})

Create a detailed prompt for AI image generation that will create a thumbnail optimized for maximum click-through rate. Be specific about visual elements, colors, composition, and text treatment.`;

  const userPrompt = `Create an optimized ${format} thumbnail prompt for: "${context.content}"

Video Type: ${context.videoType}
Mood: ${context.mood}
Target Audience: ${context.targetAudience}
Call to Action: ${context.callToAction}
Color Scheme: ${context.colorScheme}
Text Placement: ${context.textPlacement}
Has Image: ${context.hasImage ? 'Yes - enhance/incorporate existing image' : 'No - generate from scratch'}
Style: ${context.style}

Make the prompt detailed and specific for high engagement.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ],
    max_tokens: 400,
    temperature: 0.7,
  });

  return response.choices[0].message.content.trim();
}

// Fallback prompt generation if OpenAI fails
function generateFallbackPrompts(text, style, hasImage, context) {
  const { videoType = 'general', mood = 'engaging', colorScheme = 'vibrant' } = context;
  
  const baseText = text || 'Stunning Thumbnail';
  
  const horizontalPrompt = hasImage 
    ? `Transform this image into a professional ${style} YouTube thumbnail for "${baseText}". Make it ${mood} and ${colorScheme} with high contrast, perfect lighting, and eye-catching design optimized for ${videoType} content. Use 16:9 aspect ratio.`
    : `Create a stunning ${style} YouTube thumbnail for "${baseText}". Make it ${mood} and ${colorScheme} with professional design, high contrast, and optimized for ${videoType} content. Use 16:9 aspect ratio.`;

  const verticalPrompt = hasImage
    ? `Transform this image into a professional ${style} vertical thumbnail for "${baseText}". Optimize for Shorts/Reels with ${mood} and ${colorScheme} design, high contrast, and mobile-first layout. Use 9:16 aspect ratio.`
    : `Create a stunning ${style} vertical thumbnail for "${baseText}". Optimize for Shorts/Reels with ${mood} and ${colorScheme} design, professional layout optimized for mobile viewing. Use 9:16 aspect ratio.`;

  return [horizontalPrompt, verticalPrompt];
}

// Generate a single thumbnail
async function generateSingleThumbnail(ai, prompt, base64Image, mimeType, format, originalText) {
  // Add format-specific instructions to the prompt
  const formatInstructions = format === 'horizontal' 
    ? "Create this as a horizontal 16:9 aspect ratio thumbnail perfect for YouTube."
    : "Create this as a vertical 9:16 aspect ratio thumbnail perfect for YouTube Shorts and social media reels.";
  
  const finalPrompt = `${prompt}\n\n${formatInstructions}`;

  let promptArray = [{ text: finalPrompt }];
  
  if (base64Image) {
    promptArray.push({
      inlineData: {
        mimeType: mimeType,
        data: base64Image,
      },
    });
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image-preview",
    contents: promptArray,
  });

  let generatedImageData = null;
  let textResponse = "";

  for (const part of response.candidates[0].content.parts) {
    if (part.text) {
      textResponse += part.text;
    } else if (part.inlineData) {
      generatedImageData = part.inlineData.data;
    }
  }

  if (generatedImageData) {
    return {
      imageData: generatedImageData,
      description: textResponse || `${format} thumbnail for: ${originalText}`,
    };
  } else {
    throw new Error(`No image generated for ${format} format`);
  }
}
