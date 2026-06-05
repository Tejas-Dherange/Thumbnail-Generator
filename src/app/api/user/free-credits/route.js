export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    // Get authenticated user
    const session = await auth();
    
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized - Please sign in" },
        { status: 401 }
      );
    }

    // Get or create user
    let user = await prisma.user.findUnique({
      where: { clerkUserId: session.userId },
    });

    if (!user) {
      // Get user details from Clerk
      const { clerkClient } = await import('@clerk/nextjs/server');
      const client = await clerkClient();
      const clerkUser = await client.users.getUser(session.userId);
      
      user = await prisma.user.create({
        data: {
          clerkUserId: session.userId,
          email: clerkUser.emailAddresses?.[0]?.emailAddress || null,
          credits: 60, // Give 60 free credits (2 thumbnails) to new users
        },
      });

      return NextResponse.json({
        success: true,
        message: "Welcome! You've received 60 free credits",
        user: {
          id: user.id,
          email: user.email,
          credits: user.credits,
        },
      });
    }

    // Check if user already has credits
    if (user.credits > 0) {
      return NextResponse.json({
        success: true,
        message: "You already have credits",
        user: {
          id: user.id,
          email: user.email,
          credits: user.credits,
        },
      });
    }

    // Give 60 free credits if user has 0 credits
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        credits: { increment: 60 },
      },
    });

    return NextResponse.json({
      success: true,
      message: "You've received 60 free credits!",
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        credits: updatedUser.credits,
      },
    });

  } catch (error) {
    console.error("Error in free credits API:", error);
    return NextResponse.json(
      { error: "Failed to process free credits" },
      { status: 500 }
    );
  }
}
