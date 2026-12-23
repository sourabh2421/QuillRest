import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/lib/models/Order";
import { isRazorpayConfigured, verifyPaymentSignature } from "@/lib/razorpay";

export const dynamic = "force-dynamic";

/**
 * POST /api/checkout/verify-payment
 * Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 * (exactly what Razorpay Checkout's success handler returns)
 *
 * The order is marked "paid" only if the HMAC signature verifies against
 * the key secret. The browser can never mark an order paid by itself.
 */
export async function POST(req: NextRequest) {
  if (!isRazorpayConfigured()) {
    return NextResponse.json(
      { error: "Online payment is not configured.", code: "PAYMENT_NOT_CONFIGURED" },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const razorpayOrderId =
    typeof body.razorpay_order_id === "string" ? body.razorpay_order_id : "";
  const razorpayPaymentId =
    typeof body.razorpay_payment_id === "string" ? body.razorpay_payment_id : "";
  const razorpaySignature =
    typeof body.razorpay_signature === "string" ? body.razorpay_signature : "";

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return NextResponse.json(
      { error: "Missing payment details." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const order = await Order.findOne({ razorpayOrderId });
    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    // Idempotent: webhook may have already confirmed this payment.
    if (order.status === "paid") {
      return NextResponse.json({
        orderId: order._id.toString(),
        status: order.status,
        total: order.total,
        razorpayPaymentId: order.razorpayPaymentId,
      });
    }

    const valid = verifyPaymentSignature({
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    if (!valid) {
      order.status = "failed";
      order.failureReason = "Payment signature verification failed";
      await order.save();
      return NextResponse.json(
        { error: "Payment could not be verified. If money was debited, it will be refunded automatically by Razorpay." },
        { status: 400 }
      );
    }

    order.status = "paid";
    order.razorpayPaymentId = razorpayPaymentId;
    order.paidAt = new Date();
    order.failureReason = undefined;
    await order.save();

    return NextResponse.json({
      orderId: order._id.toString(),
      status: order.status,
      total: order.total,
      razorpayPaymentId,
    });
  } catch (err) {
    console.error("[POST /api/checkout/verify-payment]", err);
    return NextResponse.json(
      { error: "Could not verify payment. Please contact us with your payment id." },
      { status: 500 }
    );
  }
}
