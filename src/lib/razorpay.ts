import { createHmac, timingSafeEqual } from "crypto";

/**
 * Server-only Razorpay helpers. No Razorpay SDK dependency: order creation
 * uses fetch against the Razorpay REST API, signature checks use Node crypto.
 *
 * NEVER import this file from a client component — it reads the key secret.
 *
 * Env (set in the deploy platform / .env.local, never in chat or git):
 *   RAZORPAY_KEY_ID          publishable key id (rzp_test_… / rzp_live_…)
 *   RAZORPAY_KEY_SECRET      secret key (RAZORPAY_SECRET also accepted)
 *   RAZORPAY_WEBHOOK_SECRET  secret chosen when registering the webhook
 */

export function getRazorpayKeyId(): string | null {
  return process.env.RAZORPAY_KEY_ID?.trim() || null;
}

function getRazorpayKeySecret(): string | null {
  return (
    process.env.RAZORPAY_KEY_SECRET?.trim() ||
    process.env.RAZORPAY_SECRET?.trim() ||
    null
  );
}

export function getRazorpayWebhookSecret(): string | null {
  return process.env.RAZORPAY_WEBHOOK_SECRET?.trim() || null;
}

/** True only when both halves of the API key pair are present. */
export function isRazorpayConfigured(): boolean {
  return Boolean(getRazorpayKeyId() && getRazorpayKeySecret());
}

export interface RazorpayOrder {
  id: string;
  amount: number; // paise
  currency: string;
  status: string;
  receipt?: string;
}

/**
 * Create an order at Razorpay. Amount is in paise and must already have been
 * computed server-side from database prices — never from client input.
 */
export async function createRazorpayOrder(params: {
  amountPaise: number;
  currency?: string;
  receipt: string;
  notes?: Record<string, string>;
}): Promise<RazorpayOrder> {
  const keyId = getRazorpayKeyId();
  const keySecret = getRazorpayKeySecret();
  if (!keyId || !keySecret) {
    throw new Error("Razorpay is not configured");
  }

  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: params.amountPaise,
      currency: params.currency ?? "INR",
      receipt: params.receipt,
      notes: params.notes ?? {},
    }),
  });

  const data = (await res.json().catch(() => null)) as
    | (RazorpayOrder & { error?: { description?: string } })
    | null;

  if (!res.ok || !data?.id) {
    const description =
      data?.error?.description || `Razorpay order creation failed (${res.status})`;
    throw new Error(description);
  }

  return data;
}

function hmacHex(secret: string, payload: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqualHex(expected: string, actual: string): boolean {
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(actual, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * Verify the signature Razorpay Checkout returns after a payment:
 * HMAC-SHA256(`${razorpay_order_id}|${razorpay_payment_id}`, key_secret).
 */
export function verifyPaymentSignature(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}): boolean {
  const keySecret = getRazorpayKeySecret();
  if (!keySecret) return false;
  const expected = hmacHex(
    keySecret,
    `${params.razorpayOrderId}|${params.razorpayPaymentId}`
  );
  return safeEqualHex(expected, params.razorpaySignature);
}

/**
 * Verify a webhook signature over the RAW request body:
 * HMAC-SHA256(rawBody, webhook_secret). The body must not be re-serialised.
 */
export function verifyWebhookSignature(
  rawBody: string,
  signature: string | null
): boolean {
  const webhookSecret = getRazorpayWebhookSecret();
  if (!webhookSecret || !signature) return false;
  return safeEqualHex(hmacHex(webhookSecret, rawBody), signature);
}
