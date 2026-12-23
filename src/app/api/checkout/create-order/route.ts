import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/lib/models/Order";
import {
  createRazorpayOrder,
  getRazorpayKeyId,
  isRazorpayConfigured,
} from "@/lib/razorpay";
import {
  priceCartFromDB,
  CheckoutPricingError,
  type CheckoutItemInput,
} from "@/lib/checkout-pricing";

export const dynamic = "force-dynamic";

const NOT_CONFIGURED = {
  error:
    "Online payment is not configured yet. Please place your order on WhatsApp instead.",
  code: "PAYMENT_NOT_CONFIGURED",
};

/** GET /api/checkout/create-order — lets the checkout page show the honest
 *  "online payment not configured" state before the customer submits. */
export async function GET() {
  return NextResponse.json({
    onlinePaymentConfigured: isRazorpayConfigured(),
  });
}

/**
 * POST /api/checkout/create-order
 * Body: { items: [{ slug, size?, color?, quantity }], customer: {...} }
 * Prices are re-read from MongoDB server-side; any client-sent price is ignored.
 * Creates a persisted Order (status "created") + a Razorpay order, and
 * returns everything Razorpay Checkout needs. No order is created when
 * Razorpay keys are absent.
 */
export async function POST(req: NextRequest) {
  if (!isRazorpayConfigured()) {
    return NextResponse.json(NOT_CONFIGURED, { status: 503 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { items, customer } = (body ?? {}) as {
    items?: unknown;
    customer?: Record<string, unknown>;
  };

  // --- Validate customer ---
  const name = typeof customer?.name === "string" ? customer.name.trim() : "";
  const phone = typeof customer?.phone === "string" ? customer.phone.trim() : "";
  const email = typeof customer?.email === "string" ? customer.email.trim() : "";
  const address =
    typeof customer?.address === "string" ? customer.address.trim() : "";
  const city = typeof customer?.city === "string" ? customer.city.trim() : "";
  const notes = typeof customer?.notes === "string" ? customer.notes.trim() : "";

  if (!name || !phone || !address) {
    return NextResponse.json(
      { error: "Name, phone number and shipping address are required." },
      { status: 400 }
    );
  }
  if (!/^\+?[0-9\s-]{10,15}$/.test(phone)) {
    return NextResponse.json(
      { error: "Enter a valid phone number." },
      { status: 400 }
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  // --- Validate items (slug/size/color/quantity only — never price) ---
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }
  const itemInputs: CheckoutItemInput[] = [];
  for (const raw of items) {
    const item = raw as Record<string, unknown>;
    const slug = typeof item?.slug === "string" ? item.slug.trim() : "";
    const quantity = Number(item?.quantity);
    if (!slug || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return NextResponse.json(
        { error: "Invalid item in cart." },
        { status: 400 }
      );
    }
    itemInputs.push({
      slug,
      size: typeof item.size === "string" ? item.size : undefined,
      color: typeof item.color === "string" ? item.color : undefined,
      quantity,
    });
  }

  try {
    await connectDB();

    // Server-side re-pricing from MongoDB.
    const priced = await priceCartFromDB(itemInputs);

    // Persist our order first (status "created"), then create the Razorpay
    // order against it so a payment can always be reconciled to a record.
    const order = await Order.create({
      items: priced.items,
      subtotal: priced.subtotal,
      shipping: priced.shipping,
      tax: priced.tax,
      total: priced.total,
      amountPaise: priced.amountPaise,
      currency: "INR",
      customer: { name, phone, email: email || undefined, address, city, notes },
      status: "created",
    });

    let razorpayOrder;
    try {
      razorpayOrder = await createRazorpayOrder({
        amountPaise: priced.amountPaise,
        currency: "INR",
        receipt: order._id.toString(),
        notes: { orderId: order._id.toString() },
      });
    } catch (err) {
      order.status = "failed";
      order.failureReason =
        err instanceof Error ? err.message : "Razorpay order creation failed";
      await order.save();
      console.error("[POST /api/checkout/create-order] Razorpay:", err);
      return NextResponse.json(
        {
          error:
            "Could not start online payment right now. Please try again or order on WhatsApp.",
        },
        { status: 502 }
      );
    }

    order.razorpayOrderId = razorpayOrder.id;
    await order.save();

    return NextResponse.json({
      orderId: order._id.toString(),
      razorpayOrderId: razorpayOrder.id,
      // Publishable key id — safe to send to the browser.
      keyId: getRazorpayKeyId(),
      amount: priced.amountPaise, // paise
      currency: "INR",
      subtotal: priced.subtotal,
      shipping: priced.shipping,
      tax: priced.tax,
      total: priced.total,
      items: priced.items.map((i) => ({
        slug: i.slug,
        name: i.name,
        size: i.size,
        color: i.color,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        lineTotal: i.lineTotal,
      })),
    });
  } catch (err) {
    if (err instanceof CheckoutPricingError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("[POST /api/checkout/create-order]", err);
    return NextResponse.json(
      { error: "Could not create your order. Please try again or order on WhatsApp." },
      { status: 500 }
    );
  }
}
