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
    const { amount, description = "Manual credit adjustment" } = body;

    if (!amount || typeof amount !== 'number') {
      return NextResponse.json(
        { error: "Valid amount is required" },
        { status: 400 }
      );
    }

    // Add credits to user account
    const updatedUser = await UserService.updateUserCredits(session.userId, amount);

    if (!updatedUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Log the credit transaction
    if (amount !== 0) {
      await UserService.logUsage(
        session.userId, 
        `credit_adjustment_${Date.now()}`, 
        1, 
        -amount // Negative because we're adding credits
      );
    }

    return NextResponse.json({
      success: true,
      newBalance: updatedUser.credits,
      adjustment: amount,
      message: amount > 0 
        ? `Added ${amount} credits to your account` 
        : `Deducted ${Math.abs(amount)} credits from your account`
    });

  } catch (error) {
    console.error("Error adjusting credits:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
