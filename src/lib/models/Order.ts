import mongoose, { Schema, model, models } from "mongoose";

/**
 * Order lifecycle:
 *  - "created": order persisted and a Razorpay order exists, payment pending
 *               (customer may still pay, abandon, or retry checkout).
 *  - "paid":    payment signature verified server-side (verify-payment route)
 *               or confirmed by a signed Razorpay webhook.
 *  - "failed":  Razorpay reported a failed payment, order creation at
 *               Razorpay failed, or signature verification failed.
 *               A later valid signature/webhook can still move failed -> paid
 *               (e.g. customer retries the same Razorpay order successfully).
 *               "paid" is terminal and never downgraded.
 */
export type OrderStatus = "created" | "paid" | "failed";

export interface IOrderItem {
  /** Cart slug. For products stored in MongoDB this is the product _id. */
  slug: string;
  productId?: mongoose.Types.ObjectId;
  name: string;
  size?: string;
  color?: string;
  quantity: number;
  /** Server-side unit price in INR, read from MongoDB at order time. */
  unitPrice: number;
  /** unitPrice * quantity, in INR. */
  lineTotal: number;
}

export interface IOrder {
  items: IOrderItem[];
  /** All amounts in INR (rupees), except amountPaise. */
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  /** total * 100 — the exact amount sent to Razorpay. */
  amountPaise: number;
  currency: string;
  customer: {
    name: string;
    phone: string;
    email?: string;
    address: string;
    city?: string;
    notes?: string;
  };
  status: OrderStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  paidAt?: Date;
  failureReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    slug: { type: String, required: true, trim: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
    name: { type: String, required: true, trim: true },
    size: { type: String, trim: true },
    color: { type: String, trim: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    items: { type: [OrderItemSchema], required: true },
    subtotal: { type: Number, required: true, min: 0 },
    shipping: { type: Number, required: true, default: 0, min: 0 },
    tax: { type: Number, required: true, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
    amountPaise: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: "INR" },
    customer: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      email: { type: String, trim: true, lowercase: true },
      address: { type: String, required: true, trim: true },
      city: { type: String, trim: true },
      notes: { type: String, trim: true },
    },
    status: {
      type: String,
      enum: ["created", "paid", "failed"],
      default: "created",
      index: true,
    },
    razorpayOrderId: { type: String, trim: true, unique: true, sparse: true },
    razorpayPaymentId: { type: String, trim: true },
    paidAt: { type: Date },
    failureReason: { type: String, trim: true },
  },
  { timestamps: true }
);

// Prevent model re-registration on hot reload
const Order = models.Order || model<IOrder>("Order", OrderSchema);

export default Order;
