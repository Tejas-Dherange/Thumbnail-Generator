export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { getUserThumbnails, deleteThumbnail } from "@/lib/cloudinary";
import { auth } from "@clerk/nextjs/server";

export async function GET(request) {
  try {
    // Get authenticated user
    const session = await auth();
    
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized - Please sign in" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const requestedUserId = searchParams.get('userId');
    const limit = parseInt(searchParams.get('limit') || '50');

    // Ensure users can only fetch their own thumbnails
    const userId = session.userId;
    
    // If a userId is provided in the query but it doesn't match the authenticated user, deny access
    if (requestedUserId && requestedUserId !== userId && requestedUserId !== 'anonymous') {
      return NextResponse.json(
        { error: "Forbidden - You can only access your own thumbnails" },
        { status: 403 }
      );
    }

    console.log('Fetching thumbnails for authenticated user:', userId);
    const result = await getUserThumbnails(userId, limit);

    if (result.success) {
      return NextResponse.json({
        success: true,
        thumbnails: result.thumbnails,
        count: result.thumbnails.length,
        userId: userId, // Include for debugging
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
    // Get authenticated user
    const session = await auth();
    
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized - Please sign in" },
        { status: 401 }
      );
    }

    const { publicId } = await request.json();

    if (!publicId) {
      return NextResponse.json(
        { error: "Public ID is required" },
        { status: 400 }
      );
    }

    // Verify that the thumbnail belongs to the authenticated user
    // We'll get the resource details first to check ownership
    const cloudinaryV2 = (await import('@/lib/cloudinary')).default;
    
    try {
      const resourceDetails = await cloudinaryV2.api.resource(publicId, {
        context: true
      });
      
      const thumbnailUserId = resourceDetails.context?.userId;
      
      if (!thumbnailUserId || thumbnailUserId !== session.userId) {
        return NextResponse.json(
          { error: "Forbidden - You can only delete your own thumbnails" },
          { status: 403 }
        );
      }
    } catch (resourceError) {
      console.error('Error fetching resource details:', resourceError);
      return NextResponse.json(
        { error: "Thumbnail not found or access denied" },
        { status: 404 }
      );
    }

    // If ownership is verified, proceed with deletion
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
