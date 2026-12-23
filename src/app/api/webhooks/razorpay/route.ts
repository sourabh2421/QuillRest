import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/lib/models/Order";
import {
  getRazorpayWebhookSecret,
  verifyWebhookSignature,
} from "@/lib/razorpay";

export const dynamic = "force-dynamic";

/**
 * POST /api/webhooks/razorpay
 *
 * Register this URL in Razorpay Dashboard → Settings → Webhooks with events
 * `payment.captured`, `payment.failed` and `order.paid`, and set the same
 * secret as RAZORPAY_WEBHOOK_SECRET in the deploy environment.
 *
 * This is the safety net for payments where the customer's browser closed
 * before verify-payment ran. Signature is verified over the RAW body.
 */
export async function POST(req: NextRequest) {
  if (!getRazorpayWebhookSecret()) {
    return NextResponse.json(
      { error: "Webhook secret is not configured." },
      { status: 503 }
    );
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature");

  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  let event: {
    event?: string;
    payload?: {
      payment?: { entity?: Record<string, unknown> };
      order?: { entity?: Record<string, unknown> };
    };
  };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const payment = event.payload?.payment?.entity;
  const razorpayOrderId =
    (typeof payment?.order_id === "string" && payment.order_id) ||
    (typeof event.payload?.order?.entity?.id === "string" &&
      (event.payload.order.entity.id as string)) ||
    null;
  const razorpayPaymentId =
    typeof payment?.id === "string" ? payment.id : undefined;
  const paidAmountPaise =
    typeof payment?.amount === "number" ? payment.amount : undefined;

  // Acknowledge events we don't act on so Razorpay stops retrying them.
  if (!razorpayOrderId) {
    return NextResponse.json({ received: true });
  }

  try {
    await connectDB();
    const order = await Order.findOne({ razorpayOrderId });
    if (!order) {
      // Unknown order (e.g. test event from another integration): ack it.
      return NextResponse.json({ received: true });
    }

    switch (event.event) {
      case "payment.captured":
      case "order.paid": {
        if (order.status !== "paid") {
          if (
            paidAmountPaise !== undefined &&
            paidAmountPaise !== order.amountPaise
          ) {
            console.error(
              `[razorpay webhook] amount mismatch for order ${order._id}: ` +
                `expected ${order.amountPaise} paise, got ${paidAmountPaise}`
            );
            order.failureReason = "Webhook amount mismatch — needs manual review";
            await order.save();
            break;
          }
          order.status = "paid";
          if (razorpayPaymentId) order.razorpayPaymentId = razorpayPaymentId;
          order.paidAt = new Date();
          order.failureReason = undefined;
          await order.save();
        }
        break;
      }
      case "payment.failed": {
        // Never downgrade a paid order (a later attempt can fail after an
        // earlier one succeeded on the same Razorpay order).
        if (order.status !== "paid") {
          order.status = "failed";
          order.failureReason =
            typeof payment?.error_description === "string"
              ? payment.error_description
              : "Payment failed";
          await order.save();
        }
        break;
      }
      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("[POST /api/webhooks/razorpay]", err);
    // 500 so Razorpay retries delivery.
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 });
  }
}
