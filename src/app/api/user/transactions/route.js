export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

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

    // Find user in database
    const user = await prisma.user.findUnique({
      where: { clerkUserId: session.userId },
      include: {
        transactions: {
          orderBy: { createdAt: 'desc' },
          take: 20, // Get last 20 transactions
        },
        subscription: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Format transactions for frontend
    const formattedTransactions = user.transactions.map(transaction => ({
      id: transaction.id,
      razorpayPaymentId: transaction.razorpayPaymentId,
      razorpayOrderId: transaction.razorpayOrderId,
      amount: transaction.amount / 100, // Convert paisa to rupees for display
      creditsBought: transaction.creditsBought,
      status: transaction.status,
      createdAt: transaction.createdAt,
    }));

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          credits: user.credits,
          subscription: user.subscription,
        },
        transactions: formattedTransactions,
      },
    });

  } catch (error) {
    console.error("Error fetching user transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}
