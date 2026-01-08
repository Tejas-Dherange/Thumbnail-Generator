import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { enforceRateLimit } from "@/lib/ratelimit";
import { parseThumbnailFormData, sanitizeString } from "@/lib/validation";
import { UserService } from "@/lib/userService";

// Use Node.js runtime for compatibility
export const runtime = "nodejs";

// Credit cost per thumbnail generation
const CREDITS_PER_GENERATION = 30;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Preprocess image for specific aspect ratio
async function preprocessImage(imageBuffer, width, height, format) {
  try {
    console.log(
      `Starting image preprocessing for ${format} format: ${width}x${height}`
    );

    // Try to use @napi-rs/image for image processing
    const { Transformer } = await import("@napi-rs/image");

    // Create transformer from buffer
    const transformer = new Transformer(imageBuffer);

    // For now, let's do a simple resize to the target dimensions
    // @napi-rs/image will handle the aspect ratio and cropping automatically
    const processedBuffer = await transformer.resize(width, height).jpeg(95); // 95% quality

    console.log(
      `Successfully processed image to ${width}x${height} (${format} format)`
    );
    return Buffer.from(processedBuffer);
  } catch (error) {
    console.error("Error preprocessing image with @napi-rs/image:", error);
    console.log("Falling back to original image");
    return imageBuffer; // Return original if processing fails
  }
}

export async function POST(request) {
  console.log("=== Thumbnail Generation API Start ===");

  try {
    // 1. Authentication Check
    const session = await auth();
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized - Please sign in" },
        { status: 401 }
      );
    }

    console.log("User authenticated:", session.userId);

    // 2. Rate Limiting
    const rateLimitResult = await enforceRateLimit(session.userId, 'aiGeneration');
    if (rateLimitResult) {
      return NextResponse.json(rateLimitResult, { 
        status: 429,
        headers: {
          'X-RateLimit-Limit': rateLimitResult.limit.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': rateLimitResult.reset,
          'Retry-After': rateLimitResult.retryAfter.toString(),
        }
      });
    }

    // 3. Parse and Validate Input
    const formData = await request.formData();
    let validatedData;
    
    try {
      validatedData = await parseThumbnailFormData(formData);
    } catch (validationError) {
      console.error("Validation error:", validationError);
      return NextResponse.json(
        { 
          error: "Invalid input",
          details: validationError.message,
          issues: validationError.errors || []
        },
        { status: 400 }
      );
    }

    // Sanitize text inputs
    if (validatedData.text) {
      validatedData.text = sanitizeString(validatedData.text);
    }
    if (validatedData.prompt) {
      validatedData.prompt = sanitizeString(validatedData.prompt);
    }

    // 4. Atomic Credit Deduction (FIXES RACE CONDITION BUG #1)
    const creditResult = await UserService.deductCreditsAtomic(
      session.userId,
      CREDITS_PER_GENERATION
    );

    if (!creditResult.success) {
      return NextResponse.json(
        {
          error: creditResult.error || "Insufficient credits",
          required: CREDITS_PER_GENERATION,
          available: creditResult.currentBalance || 0,
          message: `You need ${CREDITS_PER_GENERATION} credits to generate thumbnails. ${creditResult.error}`,
        },
        { status: 402 } // Payment Required
      );
    }

    console.log(`Credits deducted. New balance: ${creditResult.newBalance}`);

    // 5. Proceed with generation using validated data
    const { text, prompt: customPrompt, image, style, selectedFormats, variantCount } = validatedData;
    const { videoType, mood, targetAudience, callToAction, colorScheme, textPlacement } = validatedData;

    const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

    let base64ImageHorizontal = null;
    let base64ImageVertical = null;
    let mimeType = null;

    // Process uploaded image for selected formats if image is provided
    if (image) {
      const imageBuffer = await image.arrayBuffer();

      // Preprocess image for horizontal format (16:9 - 1920x1080) if YouTube is selected
      if (selectedFormats.includes("youtube")) {
        const processedBufferHorizontal = await preprocessImage(
          Buffer.from(imageBuffer),
          1920,
          1080,
          "horizontal"
        );
        base64ImageHorizontal = processedBufferHorizontal.toString("base64");
      }

      // Preprocess image for vertical format (9:16 - 1080x1920) if Shorts is selected
      if (selectedFormats.includes("shorts")) {
        const processedBufferVertical = await preprocessImage(
          Buffer.from(imageBuffer),
          1080,
          1920,
          "vertical"
        );
        base64ImageVertical = processedBufferVertical.toString("base64");
      }

      mimeType = "image/jpeg"; // After processing, it's always JPEG
    }

    let enhancedPrompts = [];
    let finalPrompts = [];

    // Always use OpenAI to enhance custom prompts only
    try {
      // Only enhance if there's a custom prompt
      if (customPrompt && customPrompt.trim()) {
        const customPromptText = customPrompt.trim();

        // Enhanced prompts for selected formats
        for (const format of selectedFormats) {
          const formatType = format === "youtube" ? "horizontal" : "vertical";
          const enhancedPrompt = await generateEnhancedPrompt(
            customPromptText,
            formatType
          );
          enhancedPrompts.push(enhancedPrompt);
          finalPrompts.push(enhancedPrompt);
        }
      } else {
        // If no custom prompt, use fallback prompts with questionnaire data
        const fallbackPrompts = generateFallbackPrompts(text, style, image, {
          videoType,
          mood,
          targetAudience,
          callToAction,
          colorScheme,
          textPlacement,
        });

        finalPrompts = [];
        selectedFormats.forEach((format) => {
          if (format === "youtube") {
            finalPrompts.push(fallbackPrompts.horizontal);
          } else if (format === "shorts") {
            finalPrompts.push(fallbackPrompts.vertical);
          }
        });
      }
    } catch (openaiError) {
      console.error(
        "OpenAI enhancement failed, using fallback prompts:",
        openaiError
      );

      // Fallback to template-based prompts if OpenAI fails
      const fallbackPrompts = generateFallbackPrompts(
        customPrompt && customPrompt.trim() ? customPrompt.trim() : text,
        style,
        image,
        {
          videoType,
          mood,
          targetAudience,
          callToAction,
          colorScheme,
          textPlacement,
        }
      );

      finalPrompts = [];
      selectedFormats.forEach((format) => {
        if (format === "youtube") {
          finalPrompts.push(fallbackPrompts.horizontal);
        } else if (format === "shorts") {
          finalPrompts.push(fallbackPrompts.vertical);
        }
      });
    }

    // Generate thumbnails with custom variants
    const generatedThumbnails = [];

    for (
      let formatIndex = 0;
      formatIndex < selectedFormats.length;
      formatIndex++
    ) {
      const formatName = selectedFormats[formatIndex]; // "youtube" or "shorts"
      const format = formatName === "youtube" ? "horizontal" : "vertical"; // Convert to internal format
      const prompt = finalPrompts[formatIndex] || finalPrompts[0];

      console.log(
        `Generating thumbnails for format: ${formatName} (${format}) with prompt: ${prompt}`
      );
      
      const base64Image =
        format === "horizontal" ? base64ImageHorizontal : base64ImageVertical;

      // Generate specified number of variants for each format
      for (let variant = 1; variant <= variantCount; variant++) {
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
            const dimensions =
              format === "horizontal" ? "1920x1080" : "1080x1920";
            generatedThumbnails.push({
              id: `thumbnail_${formatName}_v${variant}_${Date.now()}_${formatIndex}_${variant}`,
              url: `data:image/png;base64,${thumbnail.imageData}`,
              imageData: thumbnail.imageData,
              description: thumbnail.description,
              format: format,
              formatName: formatName, // "youtube" or "shorts"
              variant: variant,
              prompt: prompt,
              dimensions: dimensions,
            });
          }
        } catch (error) {
          console.error(
            `Error generating ${format} thumbnail variant ${variant}:`,
            error
          );
          // Continue with other variants even if one fails
        }
      }
    }

    if (generatedThumbnails.length === 0) {
      // If generation failed, refund credits
      try {
        await prisma.user.update({
          where: { clerkUserId: session.userId },
          data: {
            credits: { increment: CREDITS_PER_GENERATION },
          },
        });
        console.log(`Credits refunded due to generation failure`);
      } catch (refundError) {
        console.error("Error refunding credits:", refundError);
      }

      return NextResponse.json(
        {
          success: false,
          error: "Failed to generate any thumbnails",
        },
        { status: 500 }
      );
    }

    // Log usage after successful generation
    try {
      const user = await prisma.user.findUnique({
        where: { clerkUserId: session.userId },
        select: { id: true },
      });

      if (user) {
        await prisma.usageLog.create({
          data: {
            userId: user.id,
            inputCount: generatedThumbnails.length,
            creditsUsed: CREDITS_PER_GENERATION,
            followUp: false,
          },
        });
      }
    } catch (usageLogError) {
      console.error("Error logging usage:", usageLogError);
      // Don't fail the request if logging fails
    }

    return NextResponse.json({
      success: true,
      thumbnails: generatedThumbnails,
      enhancedPrompts: enhancedPrompts,
      originalText: text || "Image enhancement",
      style: style,
      inputType: customPrompt
        ? "custom"
        : image && text
        ? "both"
        : image
        ? "image"
        : "text",
      generatedFormats: ["horizontal"], // Only horizontal
      totalGenerated: generatedThumbnails.length,
      creditsUsed: CREDITS_PER_GENERATION,
    });
  } catch (error) {
    console.error("Error in thumbnail generation:", error);
    console.error("Error stack:", error.stack);
    console.error("Error details:", {
      message: error.message,
      name: error.name,
      cause: error.cause,
    });

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate thumbnails",
        details:
          process.env.NODE_ENV === "development"
            ? error.message
            : "Server error",
      },
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}

// Enhanced prompt generation using OpenAI GPT-4 - Simple custom prompt enhancement
async function generateEnhancedPrompt(customPrompt, format) {
  const formatSpecs =
    format === "vertical"
      ? {
          dimensions: "1080x1920 pixels (9:16 aspect ratio)",
          platform: "YouTube Shorts",
          description: "vertical YouTube Shorts thumbnails",
        }
      : {
          dimensions: "1920x1080 pixels (16:9 aspect ratio)",
          platform: "YouTube videos",
          description: "horizontal 16:9 YouTube thumbnails",
        };

  const systemPrompt = `
You are an expert YouTube thumbnail prompt engineer who specializes in enhancing 
user prompts for AI image generation models.

Your role:
- Take the user's custom prompt and enhance it for better AI image generation
- Keep the user's original intent and ideas intact
- Add technical details and specifications needed for professional thumbnail creation
- Optimize for ${formatSpecs.platform} viewing and maximum click-through rate

Enhancement Guidelines:
1. Preserve the user's core concept and creative vision
2. Add specific technical details for better AI generation
3. Include color, lighting, and composition specifications
4. Ensure the prompt results in ${formatSpecs.dimensions} format
5. Add professional thumbnail best practices
6. Make text bold, readable, and attention-grabbing
7. Optimize for high contrast and visual impact

Output: Enhanced prompt that maintains user intent while adding professional optimization.
`;

  const userPrompt = `
Please enhance this custom prompt for AI thumbnail generation:

Custom Prompt: "${customPrompt}"

Enhancement Requirements:
- Keep the original idea and concept intact
- Add technical specifications for ${formatSpecs.dimensions} format
- Include professional thumbnail optimization (colors, contrast, text treatment)
- Ensure high visual impact and click-through optimization
- Add specific details for better AI image generation
- Maintain the user's creative vision while making it more effective

Enhanced Prompt:`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    max_tokens: 300,
    temperature: 0.7,
  });

  return response.choices[0].message.content.trim();
}

// Fallback prompt generation if OpenAI fails - ONLY horizontal 16:9
function generateFallbackPrompts(text, style, hasImage, context) {
  const {
    videoType = "general",
    mood = "engaging",
    colorScheme = "vibrant",
  } = context;

  const baseText = text || "Stunning Thumbnail";

  const horizontalPrompt = hasImage
    ? `Transform and reshape this uploaded image into a professional ${style} YouTube thumbnail for "${baseText}". CRITICAL: Ignore the original image aspect ratio completely and force it into 1920x1080 pixels (16:9). Crop, resize, or reshape the content to fit the 16:9 format perfectly. Make it ${mood} and ${colorScheme} with high contrast, perfect lighting, and eye-catching design optimized for ${videoType} content. Final output must be exactly 1920x1080 pixels regardless of input image dimensions.`
    : `Create a stunning ${style} YouTube thumbnail for "${baseText}". Make it ${mood} and ${colorScheme} with professional design, high contrast, and optimized for ${videoType} content. Create exactly 1920x1080 pixels (16:9 aspect ratio).`;

  const verticalPrompt = hasImage
    ? `Transform and reshape this uploaded image into a professional ${style} YouTube Shorts thumbnail for "${baseText}". CRITICAL: Ignore the original image aspect ratio completely and force it into 1080x1920 pixels (9:16). Crop, resize, or reshape the content to fit the 9:16 format perfectly. Make it ${mood} and ${colorScheme} with high contrast, perfect lighting, and eye-catching design optimized for ${videoType} Shorts content. Final output must be exactly 1080x1920 pixels regardless of input image dimensions.`
    : `Create a stunning ${style} YouTube Shorts thumbnail for "${baseText}". Make it ${mood} and ${colorScheme} with professional design, high contrast, and optimized for ${videoType} Shorts content. Create exactly 1080x1920 pixels (9:16 aspect ratio).`;

  return { horizontal: horizontalPrompt, vertical: verticalPrompt };
}

// Generate a single thumbnail for specified format
async function generateSingleThumbnail(
  ai,
  prompt,
  base64Image,
  mimeType,
  format,
  originalText
) {
  // Create format-specific prompts
  let finalPrompt;
  if (format === "vertical") {
    finalPrompt = base64Image
      ? `Transform and reshape this uploaded image into a YouTube Shorts thumbnail with exactly 1080 pixels width and 1920 pixels height (9:16 aspect ratio). IMPORTANT: Ignore the original image aspect ratio completely. Crop, resize, or reshape the image content to fit perfectly into 1080x1920 format. ${prompt}. The final output must be exactly 1080x1920 pixels for YouTube Shorts regardless of input image size or shape.`
      : `Create a YouTube Shorts thumbnail image with exactly 1080 pixels width and 1920 pixels height (9:16 aspect ratio). ${prompt}. The final image must be exactly 1080x1920 pixels for vertical YouTube Shorts format.`;
  } else {
    finalPrompt = base64Image
      ? `Transform and reshape this uploaded image into a YouTube thumbnail with exactly 1920 pixels width and 1080 pixels height (16:9 aspect ratio). IMPORTANT: Ignore the original image aspect ratio completely. Crop, resize, or reshape the image content to fit perfectly into 1920x1080 format. ${prompt}. The final output must be exactly 1920x1080 pixels regardless of input image size or shape.`
      : `Create a YouTube thumbnail image with exactly 1920 pixels width and 1080 pixels height (16:9 aspect ratio). ${prompt}. The final image must be exactly 1920x1080 pixels.`;
  }

  let promptArray = [{ text: finalPrompt }];

  if (base64Image) {
    promptArray.push({
      inlineData: {
        mimeType: mimeType,
        data: base64Image,
      },
    });
  }

  console.log(promptArray);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image-preview",
    contents: promptArray,
    generationConfig: {
      maxOutputTokens: 8192,
      temperature: 0.4,
      topP: 0.8,
      topK: 40,
    },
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
      description:
        textResponse ||
        `16:9 YouTube thumbnail (1920x1080) for: ${originalText}`,
    };
  } else {
    throw new Error(`No image generated for horizontal format`);
  }
}

// Handle other HTTP methods
export async function GET(request) {
  console.log("GET request received at /api/generateThumbnails");
  console.log("Request URL:", request.url);
  console.log("Request method:", request.method);

  return NextResponse.json(
    {
      error: "Method not allowed. Use POST to generate thumbnails.",
      method: request.method,
      allowedMethods: ["POST", "OPTIONS"],
    },
    {
      status: 405,
      headers: {
        "Allow": "POST, OPTIONS",
        "Content-Type": "application/json",
      },
    }
  );
}

export async function OPTIONS(request) {
  console.log("OPTIONS request received at /api/generateThumbnails");
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Content-Type": "application/json",
    },
  });
}

export async function PUT(request) {
  console.log("PUT request received at /api/generateThumbnails");
  return NextResponse.json(
    {
      error: "Method not allowed. Use POST to generate thumbnails.",
      method: request.method,
      allowedMethods: ["POST", "OPTIONS"],
    },
    {
      status: 405,
      headers: {
        "Allow": "POST, OPTIONS",
        "Content-Type": "application/json",
      },
    }
  );
}

export async function DELETE(request) {
  console.log("DELETE request received at /api/generateThumbnails");
  return NextResponse.json(
    {
      error: "Method not allowed. Use POST to generate thumbnails.",
      method: request.method,
      allowedMethods: ["POST", "OPTIONS"],
    },
    {
      status: 405,
      headers: {
        "Allow": "POST, OPTIONS",
        "Content-Type": "application/json",
      },
    }
  );
}
