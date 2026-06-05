export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import UserService from "@/lib/userService";

export async function GET(request) {
  try {
    const session = await auth();
    
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await UserService.getUserByClerkId(session.userId);
    
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Get usage stats for the last 30 days
    const usageStats = await UserService.getUserUsageStats(session.userId);

    return NextResponse.json({
      id: user.id,
      clerkUserId: user.clerkUserId,
      email: user.email,
      credits: user.credits,
      subscription: user.subscription,
      createdAt: user.createdAt,
      usageLogs: user.usages, // Map usages to usageLogs for dashboard compatibility
      usageStats,
    });

  } catch (error) {
    console.error("Error in user API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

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
    const { email } = body;

    // Create or update user
    const user = await UserService.upsertUser(session.userId, email);

    return NextResponse.json({
      id: user.id,
      clerkUserId: user.clerkUserId,
      email: user.email,
      credits: user.credits,
      subscription: user.subscription,
      createdAt: user.createdAt,
    });

  } catch (error) {
    console.error("Error creating/updating user:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
