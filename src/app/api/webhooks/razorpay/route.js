export const dynamic = 'force-dynamic';
/**
 * Razorpay Webhook Handler
 * Handles payment events from Razorpay
 * Ensures credits are added even if user closes browser
 */

import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';

// Webhook secret from Razorpay dashboard
const WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET;

/**
 * Verify Razorpay webhook signature
 */
function verifyWebhookSignature(body, signature) {
  if (!WEBHOOK_SECRET) {
    console.warn('RAZORPAY_WEBHOOK_SECRET not configured');
    return false;
  }

  const expectedSignature = crypto
    .createHmac('sha256', WEBHOOK_SECRET)
    .update(JSON.stringify(body))
    .digest('hex');

  return expectedSignature === signature;
}

export async function POST(request) {
  try {
    const signature = request.headers.get('x-razorpay-signature');
    const body = await request.json();

    // Verify webhook signature
    if (!verifyWebhookSignature(body, signature)) {
      console.error('Invalid webhook signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    const event = body.event;
    const payload = body.payload.payment.entity;

    console.log('Razorpay webhook received:', event);

    // Handle payment success
    if (event === 'payment.captured') {
      const orderId = payload.order_id;
      const paymentId = payload.id;
      const amount = payload.amount; // in paisa

      // Find the transaction
      const transaction = await prisma.transaction.findFirst({
        where: {
          razorpayOrderId: orderId,
        },
        include: {
          user: true,
        },
      });

      if (!transaction) {
        console.error('Transaction not found for order:', orderId);
        return NextResponse.json(
          { error: 'Transaction not found' },
          { status: 404 }
        );
      }

      // Check if already processed
      if (transaction.status === 'success') {
        console.log('Transaction already processed:', transaction.id);
        return NextResponse.json({ received: true });
      }

      // Update transaction and add credits atomically
      await prisma.$transaction(async (tx) => {
        // Update transaction
        await tx.transaction.update({
          where: { id: transaction.id },
          data: {
            status: 'success',
            razorpayPaymentId: paymentId,
          },
        });

        // Add credits to user
        await tx.user.update({
          where: { id: transaction.userId },
          data: {
            credits: {
              increment: transaction.creditsBought,
            },
          },
        });
      });

      console.log(
        `✅ Webhook processed: ${transaction.creditsBought} credits added to user ${transaction.userId}`
      );

      return NextResponse.json({ received: true });
    }

    // Handle payment failed
    if (event === 'payment.failed') {
      const orderId = payload.order_id;

      await prisma.transaction.updateMany({
        where: {
          razorpayOrderId: orderId,
        },
        data: {
          status: 'failed',
        },
      });

      console.log('Payment failed for order:', orderId);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

// Reject other methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
