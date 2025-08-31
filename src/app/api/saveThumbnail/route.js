import { NextResponse } from "next/server";
import { uploadThumbnail } from "@/lib/cloudinary";

export async function POST(request) {
  try {
    const { imageData, metadata } = await request.json();

    if (!imageData) {
      return NextResponse.json(
        { error: "Image data is required" },
        { status: 400 }
      );
    }

    // Convert base64 to buffer
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
    const imageBuffer = Buffer.from(base64Data, 'base64');

    // Generate unique public_id
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 15);
    const public_id = `thumbnail_${metadata.format}_${metadata.variant}_${timestamp}_${randomId}`;

    // Upload to Cloudinary
    const result = await uploadThumbnail(imageBuffer, {
      ...metadata,
      public_id,
    });

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Thumbnail saved successfully",
        data: {
          url: result.url,
          public_id: result.public_id,
          dimensions: `${result.width}x${result.height}`,
        },
      });
    } else {
      return NextResponse.json(
        { error: "Failed to save thumbnail" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error saving thumbnail:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
