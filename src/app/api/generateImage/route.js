export const dynamic = 'force-dynamic';
import { GoogleGenAI, Modality } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // Get form data from frontend
    const formData = await request.formData();
    const image = formData.get('image');
    const text = formData.get('text');
    const customPrompt = formData.get('prompt');
    const style = formData.get('style') || 'enhanced';
    
    if (!image && !text && !customPrompt) {
      return NextResponse.json(
        { error: 'Either image, text, or custom prompt is required' },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

    let base64Image = null;
    let mimeType = null;

    // If image is provided, convert it to base64
    if (image) {
      const imageBuffer = await image.arrayBuffer();
      base64Image = Buffer.from(imageBuffer).toString("base64");
      mimeType = image.type;
    }

    // Create prompt based on custom prompt or style and text from frontend
    let promptText = "";
    
    if (customPrompt && customPrompt.trim()) {
      // Use custom prompt if provided
      promptText = customPrompt.trim();
    } else if (text && image) {
      // Both image and text provided - use style-based prompts
      const stylePrompts = {
        enhanced: `Transform this image into a stunning thumbnail for "${text}". Make it more vibrant, professional-looking, with better lighting and composition. Enhance the visual appeal and make it perfect for social media.`,
        gaming: `Create an epic gaming thumbnail for "${text}" using this image. Make it bold and energetic with gaming aesthetics, neon colors, and dynamic effects.`,
        tech: `Transform this image into a sleek tech thumbnail for "${text}". Use modern design with tech-inspired colors and professional aesthetics.`,
        food: `Create an appetizing food thumbnail for "${text}" from this image. Make it look delicious and vibrant with perfect lighting.`,
        travel: `Create an inspiring travel thumbnail for "${text}" using this image. Make it adventurous and beautiful.`,
        business: `Transform this image into a professional business thumbnail for "${text}". Use clean design and corporate aesthetics.`
      };
      promptText = stylePrompts[style] || stylePrompts.enhanced;
    } else if (image) {
      // Only image provided
      promptText = "Transform this image into a professional, eye-catching thumbnail. Enhance the visual appeal with better lighting, contrast, and composition. Make it perfect for social media with vibrant colors and modern design.";
    } else if (text) {
      // Only text provided
      promptText = `Create a stunning thumbnail image for "${text}". Make it visually appealing, professional, and perfect for social media with vibrant colors and engaging design.`;
    }

    // Create the prompt array
    let promptArray = [{ text: promptText }];
    
    // Add image to prompt if available
    if (base64Image) {
      promptArray.push({
        inlineData: {
          mimeType: mimeType,
          data: base64Image,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-image-preview",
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
      return NextResponse.json({
        success: true,
        imageData: generatedImageData,
        description: textResponse,
        originalText: text || 'Image enhancement',
        style: style,
        customPrompt: customPrompt || null,
        inputType: customPrompt ? 'custom' : (image && text ? 'both' : image ? 'image' : 'text')
      });
    } else {
      return NextResponse.json({
        success: false,
        error: 'No image generated',
        description: textResponse
      }, { status: 500 });
    }

  } catch (error) {
    console.error('Error generating image:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to generate image', 
        details: error.message 
      },
      { status: 500 }
    );
  }
}