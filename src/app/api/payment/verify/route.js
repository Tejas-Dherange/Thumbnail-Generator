import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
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
      console.error('Razorpay credentials missing for verification');
      return NextResponse.json(
        { error: "Payment verification service is not available" },
        { status: 503 }
      );
    }

    // Lazy-load Razorpay at request time (avoids build-time crash when env vars are absent)
    const RazorpaySDK = (await import("razorpay")).default;
    const razorpay = new RazorpaySDK({
      key_id: config.razorpay.keyId,
      key_secret: config.razorpay.keySecret,
    });

    const { 
      razorpay_payment_id, 
      razorpay_order_id, 
      razorpay_signature
    } = await request.json();

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing payment verification data" },
        { status: 400 }
      );
    }

    // Verify payment signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", config.razorpay.keySecret)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Payment verification failed" },
        { status: 400 }
      );
    }

    try {
      // Fetch payment details from Razorpay
      const payment = await razorpay.payments.fetch(razorpay_payment_id);
      const order = await razorpay.orders.fetch(razorpay_order_id);

      if (payment.status !== "captured") {
        return NextResponse.json(
          { error: "Payment not captured" },
          { status: 400 }
        );
      }

      // Calculate credits to add based on amount (1 ₹ = 1 credit)
      const creditsToAdd = parseInt(order.notes.amount);

      // Store payment and add credits to user using transaction
      try {
        const result = await prisma.$transaction(async (tx) => {
          // Find or create user
          let user = await tx.user.findUnique({
            where: { clerkUserId: session.userId },
          });

          if (!user) {
            // Get user details from Clerk
            const { clerkClient } = await import('@clerk/nextjs/server');
            const client = await clerkClient();
            const clerkUser = await client.users.getUser(session.userId);
            
            user = await tx.user.create({
              data: {
                clerkUserId: session.userId,
                email: clerkUser.emailAddresses?.[0]?.emailAddress || null,
                credits: 0,
              },
            });
          }

          // Create transaction record
          const transaction = await tx.transaction.create({
            data: {
              userId: user.id,
              razorpayOrderId: razorpay_order_id,
              razorpayPaymentId: razorpay_payment_id,
              razorpaySignature: razorpay_signature,
              amount: payment.amount, // Amount in paisa as received from Razorpay
              creditsBought: creditsToAdd,
              status: "success",
            },
          });

          // Add credits to user
          const updatedUser = await tx.user.update({
            where: { id: user.id },
            data: {
              credits: { increment: creditsToAdd },
            },
          });

          return { transaction, user: updatedUser };
        });

        console.log(`Payment successful for user ${session.userId}: ${creditsToAdd} credits added`);

        return NextResponse.json({
          success: true,
          message: "Payment verified and credits added successfully",
          data: {
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
            planId: order.notes.planId,
            creditsAdded: creditsToAdd,
            transactionId: result.transaction.id,
            newBalance: result.user.credits,
          },
        });

      } catch (dbError) {
        console.error("Database error:", dbError);
        // Payment was successful but DB update failed - this needs manual intervention
        return NextResponse.json(
          { 
            success: true, 
            warning: "Payment successful but there was an issue updating your account. Please contact support.",
            paymentId: razorpay_payment_id 
          },
          { status: 200 }
        );
      }

    } catch (razorpayError) {
      console.error("Razorpay API error:", razorpayError);
      return NextResponse.json(
        { error: "Failed to verify payment with Razorpay" },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("Error verifying payment:", error);
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { 
      error: "Method not allowed. Use POST to verify payments.",
      allowedMethods: ["POST"]
    },
    { status: 405 }
  );
}
