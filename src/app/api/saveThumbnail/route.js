export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { uploadThumbnail } from "@/lib/cloudinary";
import { auth } from "@clerk/nextjs/server";

export async function POST(request) {
  try {
    // Get authenticated user
    const session = await auth();
    
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized - Please sign in to save thumbnails" },
        { status: 401 }
      );
    }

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

    // Ensure the metadata uses the authenticated user's ID
    const secureMetadata = {
      ...metadata,
      userId: session.userId, // Override any userId from the client
      public_id,
    };

    console.log('Saving thumbnail for user:', session.userId);

    // Upload to Cloudinary
    const result = await uploadThumbnail(imageBuffer, secureMetadata);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Thumbnail saved successfully",
        data: {
          url: result.url,
          public_id: result.public_id,
          dimensions: `${result.width}x${result.height}`,
          userId: session.userId,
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
