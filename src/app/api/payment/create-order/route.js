import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import config from "@/lib/config";

export const dynamic = 'force-dynamic';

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

    // Check if Razorpay credentials are available
    if (!config.razorpay.isConfigured) {
      console.error('Razorpay credentials missing:', {
        keyId: !!config.razorpay.keyId,
        keySecret: !!config.razorpay.keySecret
      });
      return NextResponse.json(
        { error: "Payment service is not available at the moment" },
        { status: 503 }
      );
    }

    // Lazy-load Razorpay at request time (avoids build-time crash when env vars are absent)
    const RazorpaySDK = (await import("razorpay")).default;
    const razorpay = new RazorpaySDK({
      key_id: config.razorpay.keyId,
      key_secret: config.razorpay.keySecret,
    });

    const { planId, amount, currency = "INR" } = await request.json();

    console.log('Payment order request:', { planId, amount, currency });

    if (!planId || !amount) {
      return NextResponse.json(
        { error: "Missing required fields: planId, amount" },
        { status: 400 }
      );
    }

    // Get user details from Clerk
    const { clerkClient } = await import('@clerk/nextjs/server');
    const client = await clerkClient();
    const user = await client.users.getUser(session.userId);

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Create Razorpay order
    const amountInPaisa = amount * 100; // Razorpay expects amount in paisa
    console.log('Creating Razorpay order:', { 
      originalAmount: amount, 
      amountInPaisa: amountInPaisa 
    });

    const options = {
      amount: amountInPaisa, // Razorpay expects amount in paisa (smallest currency unit)
      currency: currency,
      receipt: `rcpt_${Date.now().toString().slice(-8)}`, // Keep receipt under 40 chars
      notes: {
        userId: session.userId,
        planId: planId,
        amount: amount,
        userEmail: user.emailAddresses?.[0]?.emailAddress || "",
        userName: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
      },
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount, // This is in paisa for Razorpay
        currency: order.currency,
        receipt: order.receipt,
      },
      displayAmount: amount, // Original amount in rupees for display
      user: {
        name: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        email: user.emailAddresses?.[0]?.emailAddress || "",
      },
      razorpayKeyId: config.razorpay.keyId,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    return NextResponse.json(
      { error: "Failed to create payment order" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { 
      error: "Method not allowed. Use POST to create payment orders.",
      allowedMethods: ["POST"]
    },
    { status: 405 }
  );
}
