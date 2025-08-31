import { NextResponse } from "next/server";
import { getUserThumbnails, deleteThumbnail } from "@/lib/cloudinary";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'anonymous';
    const limit = parseInt(searchParams.get('limit') || '50');

    const result = await getUserThumbnails(userId, limit);

    if (result.success) {
      return NextResponse.json({
        success: true,
        thumbnails: result.thumbnails,
      });
    } else {
      return NextResponse.json(
        { error: result.error || "Failed to fetch thumbnails" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error fetching saved thumbnails:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { publicId } = await request.json();

    if (!publicId) {
      return NextResponse.json(
        { error: "Public ID is required" },
        { status: 400 }
      );
    }

    const result = await deleteThumbnail(publicId);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: "Thumbnail deleted successfully",
      });
    } else {
      return NextResponse.json(
        { error: result.error || "Failed to delete thumbnail" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error deleting thumbnail:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
