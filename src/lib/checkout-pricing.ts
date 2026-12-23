import mongoose from "mongoose";
import Product from "@/lib/models/Product";
import type { IOrderItem } from "@/lib/models/Order";

/**
 * Server-side pricing for checkout.
 *
 * SHIPPING / TAX ASSUMPTION (confirm before going live):
 * The cart previously had no shipping or tax logic at all — the checkout
 * page said delivery charges would be "confirmed during order verification".
 * To take a real online payment a single payable total is required, so for
 * now: shipping is ₹0 (treated as included / free) and product prices are
 * treated as tax-inclusive (no extra tax line). Change SHIPPING_FEE_INR /
 * TAX_RATE here in one place once the real rule is decided.
 */
export const SHIPPING_FEE_INR = 0;
export const TAX_RATE = 0; // fraction of subtotal, e.g. 0.18 for 18% GST on top

export interface CheckoutItemInput {
  slug: string;
  size?: string;
  color?: string;
  quantity: number;
}

export interface PricedCart {
  items: IOrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  amountPaise: number;
}

export class CheckoutPricingError extends Error {
  status: number;
  constructor(message: string, status = 422) {
    super(message);
    this.status = status;
  }
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Re-price a cart from MongoDB. Client-sent prices/names are never trusted —
 * only slug, size, color and quantity are read from the request.
 *
 * A product is payable online only if it exists in MongoDB (seeded via
 * scripts/seed-catalogue.ts or created in the admin panel), is in stock, and
 * has a price > 0. Static-catalogue-only / "enquire for price" products are
 * rejected here so the UI can route them to the WhatsApp order option.
 */
export async function priceCartFromDB(
  inputs: CheckoutItemInput[]
): Promise<PricedCart> {
  // Merge duplicate slug+size+color lines before pricing.
  const merged = new Map<string, CheckoutItemInput>();
  for (const input of inputs) {
    const key = `${input.slug}_${input.size || "std"}_${input.color || "default"}`;
    const existing = merged.get(key);
    if (existing) existing.quantity += input.quantity;
    else merged.set(key, { ...input });
  }

  const items: IOrderItem[] = [];
  const unavailable: string[] = [];

  for (const input of merged.values()) {
    // Cart slugs for DB products are the product _id (see db-products.ts);
    // also support a textual slug field if one is added to Product later.
    let doc = null;
    if (mongoose.Types.ObjectId.isValid(input.slug)) {
      doc = await Product.findById(input.slug).lean();
    }
    if (!doc) {
      doc = await Product.findOne({ slug: input.slug } as Record<string, unknown>).lean();
    }

    if (!doc) {
      unavailable.push(input.slug);
      continue;
    }
    if (doc.inStock === false) {
      throw new CheckoutPricingError(`"${doc.name}" is currently out of stock.`);
    }
    if (!doc.price || doc.price <= 0) {
      throw new CheckoutPricingError(
        `"${doc.name}" has no online price yet. Please order it on WhatsApp.`
      );
    }
    if (
      input.size &&
      Array.isArray(doc.sizes) &&
      doc.sizes.length > 0 &&
      !doc.sizes.includes(input.size)
    ) {
      throw new CheckoutPricingError(
        `Size "${input.size}" is not available for "${doc.name}".`
      );
    }

    const unitPrice = round2(doc.price);
    items.push({
      slug: input.slug,
      productId: doc._id,
      name: doc.name,
      size: input.size,
      color: input.color,
      quantity: input.quantity,
      unitPrice,
      lineTotal: round2(unitPrice * input.quantity),
    });
  }

  if (unavailable.length > 0) {
    throw new CheckoutPricingError(
      "Some items in your cart are not available for online payment yet " +
        "(they are not in the product database with a price). " +
        "Please remove them or place the order on WhatsApp."
    );
  }
  if (items.length === 0) {
    throw new CheckoutPricingError("Your cart is empty.", 400);
  }

  const subtotal = round2(items.reduce((sum, i) => sum + i.lineTotal, 0));
  const shipping = SHIPPING_FEE_INR;
  const tax = round2(subtotal * TAX_RATE);
  const total = round2(subtotal + shipping + tax);
  const amountPaise = Math.round(total * 100);

  if (amountPaise < 100) {
    // Razorpay minimum is ₹1.
    throw new CheckoutPricingError("Order total is below the ₹1 online payment minimum.");
  }

  return { items, subtotal, shipping, tax, total, amountPaise };
}
