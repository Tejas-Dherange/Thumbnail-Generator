export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';

// Mock usage limits based on plan types
const PLAN_LIMITS = {
  free: {
    thumbnailsPerMonth: 5,
    maxVariants: 2,
    formats: ['youtube'], // Only 16:9
    quality: 'standard',
    cloudStorage: 0, // No cloud storage
    bulkGeneration: false,
    watermark: true,
    priority: false,
  },
  pro: {
    thumbnailsPerMonth: 100,
    maxVariants: 10,
    formats: ['youtube', 'shorts'], // Both 16:9 and 9:16
    quality: 'high',
    cloudStorage: 1024, // 1GB in MB
    bulkGeneration: true,
    watermark: false,
    priority: true,
  },
  premium: {
    thumbnailsPerMonth: -1, // Unlimited
    maxVariants: -1, // Unlimited
    formats: ['youtube', 'shorts'], // Both formats
    quality: 'ultra',
    cloudStorage: 10240, // 10GB in MB
    bulkGeneration: true,
    watermark: false,
    priority: true,
  },
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const planId = searchParams.get('planId') || 'free';

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Get plan limits
    const limits = PLAN_LIMITS[planId] || PLAN_LIMITS.free;

    // Mock current usage data
    // In a real application, you would fetch this from your database
    const currentUsage = {
      thumbnailsGenerated: planId === 'free' ? 2 : planId === 'pro' ? 45 : 150,
      storageUsed: planId === 'free' ? 0 : planId === 'pro' ? 256 : 1500, // MB
      variantsGenerated: planId === 'free' ? 4 : planId === 'pro' ? 200 : 500,
      lastResetDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString(),
    };

    // Calculate remaining usage
    const remaining = {
      thumbnails: limits.thumbnailsPerMonth === -1 ? -1 : Math.max(0, limits.thumbnailsPerMonth - currentUsage.thumbnailsGenerated),
      storage: limits.cloudStorage === 0 ? 0 : limits.cloudStorage === -1 ? -1 : Math.max(0, limits.cloudStorage - currentUsage.storageUsed),
      variants: limits.maxVariants === -1 ? -1 : Math.max(0, limits.maxVariants),
    };

    // Check if user has exceeded limits
    const exceeded = {
      thumbnails: limits.thumbnailsPerMonth !== -1 && currentUsage.thumbnailsGenerated >= limits.thumbnailsPerMonth,
      storage: limits.cloudStorage !== 0 && limits.cloudStorage !== -1 && currentUsage.storageUsed >= limits.cloudStorage,
    };

    return NextResponse.json({
      planId,
      limits,
      currentUsage,
      remaining,
      exceeded,
      canGenerate: !exceeded.thumbnails,
      canSave: !exceeded.storage,
    });

  } catch (error) {
    console.error('Usage check error:', error);
    return NextResponse.json(
      { error: 'Failed to check usage limits' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { userId, action, amount = 1, planId = 'free' } = await request.json();

    if (!userId || !action) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get current limits
    const limits = PLAN_LIMITS[planId] || PLAN_LIMITS.free;

    // Mock usage update
    // In a real application, you would:
    // 1. Fetch current usage from database
    // 2. Validate the action against limits
    // 3. Update usage in database
    // 4. Return updated usage data

    let updateSuccess = true;
    let message = 'Usage updated successfully';

    // Simulate different actions
    switch (action) {
      case 'generate_thumbnail':
        if (limits.thumbnailsPerMonth !== -1) {
          // Check if user has reached limit (mock check)
          updateSuccess = true; // In real app, check against actual usage
        }
        break;
      
      case 'save_thumbnail':
        if (limits.cloudStorage === 0) {
          updateSuccess = false;
          message = 'Cloud storage not available in your plan';
        }
        break;
      
      case 'bulk_generate':
        if (!limits.bulkGeneration) {
          updateSuccess = false;
          message = 'Bulk generation not available in your plan';
        }
        break;
      
      default:
        updateSuccess = false;
        message = 'Invalid action';
    }

    if (!updateSuccess) {
      return NextResponse.json(
        { error: message },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      message,
      action,
      amount,
    });

  } catch (error) {
    console.error('Usage update error:', error);
    return NextResponse.json(
      { error: 'Failed to update usage' },
      { status: 500 }
    );
  }
}
