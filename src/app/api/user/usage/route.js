export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import UserService from "@/lib/userService";

export async function POST(request) {
  try {
    const session = await auth();
    
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { imageId, inputCount, creditsUsed } = body;

    if (!inputCount || !creditsUsed) {
      return NextResponse.json(
        { error: "Missing required fields: inputCount, creditsUsed" },
        { status: 400 }
      );
    }

    // Check if user has enough credits
    const user = await UserService.getUserByClerkId(session.userId);
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    if (user.credits < creditsUsed) {
      return NextResponse.json(
        { error: "Insufficient credits" },
        { status: 402 }
      );
    }

    // Log usage and deduct credits
    const [usage, updatedUser] = await Promise.all([
      UserService.logUsage(session.userId, imageId, inputCount, creditsUsed),
      UserService.updateUserCredits(session.userId, -creditsUsed),
    ]);

    return NextResponse.json({
      usage,
      remainingCredits: updatedUser.credits,
      success: true,
    });

  } catch (error) {
    console.error("Error logging usage:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const session = await auth();
    
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const url = new URL(request.url);
    const days = parseInt(url.searchParams.get('days')) || 30;

    const usageStats = await UserService.getUserUsageStats(session.userId, days);

    return NextResponse.json(usageStats);

  } catch (error) {
    console.error("Error getting usage stats:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
