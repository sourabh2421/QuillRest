"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCartStore, useIsClient, CartItem } from "@/lib/cart-store";
import WhatsAppCTA from "@/components/WhatsAppCTA";

/* Razorpay Checkout (loaded from checkout.razorpay.com at pay time) */
interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: unknown) => void) => void;
}
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

type PaymentState =
  | "idle" // form ready
  | "creating" // creating order on our server
  | "awaiting-payment" // Razorpay modal open
  | "verifying" // verifying signature on our server
  | "success"
  | "failure";

interface PaidOrder {
  orderId: string;
  razorpayPaymentId?: string;
  total: number;
  items: CartItem[];
  itemCount: number;
}

const inr = (n: number) =>
  `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export default function CheckoutPage() {
  const isClient = useIsClient();
  const { items, getTotalItems, clearCart } = useCartStore();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    notes: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [paymentState, setPaymentState] = useState<PaymentState>("idle");
  const [paymentError, setPaymentError] = useState("");
  const [paidOrder, setPaidOrder] = useState<PaidOrder | null>(null);
  // null = still checking; false = server has no Razorpay keys configured.
  const [onlinePaymentConfigured, setOnlinePaymentConfigured] = useState<
    boolean | null
  >(null);
  const paymentCompletedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/checkout/create-order")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          setOnlinePaymentConfigured(Boolean(data.onlinePaymentConfigured));
        }
      })
      .catch(() => {
        if (!cancelled) setOnlinePaymentConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!customer.name.trim()) newErrors.name = "Full Name is required";
    if (!customer.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(customer.phone.trim())) {
      newErrors.phone = "Enter a valid phone number";
    }
    if (
      customer.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }
    if (!customer.address.trim()) newErrors.address = "Shipping address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const whatsappMessage = useCallback(() => {
    const lines = items.map(
      (item) =>
        `- ${item.name}${item.size ? ` (${item.size})` : ""}${
          item.color ? `, ${item.color}` : ""
        } x ${item.quantity}`
    );
    const details = [
      customer.name && `Name: ${customer.name}`,
      customer.phone && `Phone: ${customer.phone}`,
      customer.address &&
        `Address: ${customer.address}${customer.city ? `, ${customer.city}` : ""}`,
      customer.notes && `Notes: ${customer.notes}`,
    ].filter(Boolean);
    return [
      "Hi QuillRest, I would like to place an order:",
      ...lines,
      ...details,
    ].join("\n");
  }, [items, customer]);

  const verifyPayment = useCallback(
    async (response: RazorpaySuccessResponse, cartSnapshot: CartItem[]) => {
      setPaymentState("verifying");
      try {
        const res = await fetch("/api/checkout/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            data.error ||
              "Payment could not be verified. If money was debited, please contact us with your payment id."
          );
        }
        paymentCompletedRef.current = true;
        setPaidOrder({
          orderId: data.orderId,
          razorpayPaymentId: data.razorpayPaymentId,
          total: data.total,
          items: cartSnapshot,
          itemCount: cartSnapshot.reduce((sum, i) => sum + i.quantity, 0),
        });
        setPaymentState("success");
        clearCart();
      } catch (err) {
        setPaymentError(
          err instanceof Error
            ? err.message
            : "Payment could not be verified. Please contact us."
        );
        setPaymentState("failure");
      }
    },
    [clearCart]
  );

  const handlePayOnline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (onlinePaymentConfigured === false) return;

    setPaymentError("");
    setPaymentState("creating");
    paymentCompletedRef.current = false;
    const cartSnapshot = items;

    try {
      // 1. Create the order on our server. Prices are re-read from the
      //    database there — the cart's prices are display-only.
      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            slug: item.slug,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
          })),
          customer,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 503 && data.code === "PAYMENT_NOT_CONFIGURED") {
        setOnlinePaymentConfigured(false);
        setPaymentState("idle");
        return;
      }
      if (!res.ok) {
        throw new Error(data.error || "Could not create your order.");
      }

      // 2. Load Razorpay Checkout and open the payment modal.
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error(
          "Could not load the payment window. Check your connection and try again, or order on WhatsApp."
        );
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount, // paise, computed server-side
        currency: data.currency,
        name: "QuillRest",
        description: `Order ${data.orderId}`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: customer.name,
          email: customer.email || undefined,
          contact: customer.phone,
        },
        theme: { color: "#4595C2" },
        modal: {
          ondismiss: () => {
            // Customer closed the modal without paying. Cart is kept;
            // the unpaid order stays "created" on the server.
            if (!paymentCompletedRef.current) {
              setPaymentState("idle");
              setPaymentError(
                "Payment was cancelled — your cart is saved. You can try again or order on WhatsApp."
              );
            }
          },
        },
        handler: (response: RazorpaySuccessResponse) => {
          // 3. Never trust the browser: verify the signature server-side.
          void verifyPayment(response, cartSnapshot);
        },
      });

      rzp.on("payment.failed", (response: unknown) => {
        const description =
          (response as { error?: { description?: string } })?.error
            ?.description || "Your payment failed. No money was taken.";
        setPaymentError(description);
        setPaymentState("failure");
      });

      setPaymentState("awaiting-payment");
      rzp.open();
    } catch (err) {
      setPaymentError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or order on WhatsApp."
      );
      setPaymentState("failure");
    }
  };

  const isProcessing =
    paymentState === "creating" ||
    paymentState === "awaiting-payment" ||
    paymentState === "verifying";

  // 1. Success — only reached after server-side signature verification.
  if (isClient && paymentState === "success" && paidOrder) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-center space-y-8 animate-fade-in">
        <div className="relative w-24 h-24 mx-auto animate-pop">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100" fill="none">
            <circle
              cx="50"
              cy="50"
              r="48"
              stroke="currentColor"
              strokeWidth="3"
              className="text-green-500/20"
            />
            <circle
              cx="50"
              cy="50"
              r="48"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="302"
              className="text-green-600 animate-ring-draw"
            />
          </svg>
          <svg
            className="absolute inset-0 m-auto w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              strokeDasharray="48"
              className="animate-check-draw"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <div className="space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold font-sans text-green-600">
            Payment Successful
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
            Thank You For Your Order!
          </h1>
          <p className="font-sans text-sm text-neutral-dark/70 max-w-lg mx-auto leading-relaxed">
            Your payment has been received and verified. Our team will contact
            you shortly with shipping details.
          </p>
        </div>

        <div className="bg-neutral-light border border-neutral-dark/10 p-6 md:p-8 space-y-6 text-left max-w-xl mx-auto">
          <div className="flex justify-between items-center border-b border-neutral-dark/10 pb-4 font-sans text-xs gap-4">
            <div className="min-w-0">
              <span className="text-neutral-dark/40 uppercase font-bold block text-[10px]">Order Reference</span>
              <span className="text-neutral-dark font-extrabold text-sm break-all">{paidOrder.orderId}</span>
              {paidOrder.razorpayPaymentId && (
                <span className="text-neutral-dark/50 block mt-0.5 break-all">
                  Payment: {paidOrder.razorpayPaymentId}
                </span>
              )}
            </div>
            <div className="text-right shrink-0">
              <span className="text-neutral-dark/40 uppercase font-bold block text-[10px]">Amount Paid</span>
              <span className="text-neutral-dark font-extrabold text-sm">{inr(paidOrder.total)}</span>
              <span className="text-neutral-dark/50 block mt-0.5">{paidOrder.itemCount} items</span>
            </div>
          </div>

          <div className="space-y-4 font-sans text-xs">
            <div>
              <span className="text-neutral-dark/40 uppercase font-bold block text-[10px] mb-0.5">Delivery Details</span>
              <p className="font-semibold text-neutral-dark">{customer.name}</p>
              <p className="text-neutral-dark/70 mt-0.5">{customer.address}, {customer.city || ""}</p>
              <p className="text-neutral-dark/70 mt-0.5">Phone: {customer.phone}</p>
            </div>

            <div className="border-t border-neutral-dark/10 pt-4">
              <span className="text-neutral-dark/40 uppercase font-bold block text-[10px] mb-2">Item Breakdown</span>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {paidOrder.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-neutral-dark/70">
                    <span>
                      {item.name} {item.size ? `(${item.size})` : ""}
                    </span>
                    <span className="font-bold">Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <Link
            href="/shop"
            className="inline-block font-sans text-xs uppercase tracking-wider font-bold bg-primary text-white hover:bg-primary/95 transition-all px-8 py-4 shadow-sm"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // 2. Empty Cart Page
  if (isClient && items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-20 text-center space-y-6">
        <h1 className="font-serif text-3xl font-bold text-neutral-dark">
          No Items to Checkout
        </h1>
        <p className="font-sans text-xs text-neutral-dark/60">
          Your shopping cart is currently empty. Add products to proceed with checkout.
        </p>
        <Link
          href="/shop"
          className="inline-block font-sans text-xs uppercase tracking-wider font-bold bg-primary text-white px-8 py-3.5"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const cartItems = isClient ? items : [];
  const totalItems = isClient ? getTotalItems() : 0;
  const allPriced =
    cartItems.length > 0 && cartItems.every((i) => i.price !== null);
  const estimatedSubtotal = allPriced
    ? cartItems.reduce((sum, i) => sum + (i.price ?? 0) * i.quantity, 0)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 space-y-12 relative">
      {/* Processing overlay */}
      {isProcessing && paymentState !== "awaiting-payment" && (
        <div className="fixed inset-0 z-50 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 animate-fade-in">
          <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <p className="font-sans text-xs uppercase tracking-widest font-bold text-neutral-dark">
            {paymentState === "verifying"
              ? "Verifying your payment…"
              : "Preparing secure payment…"}
          </p>
          <p className="font-sans text-[11px] text-neutral-dark/50">
            Please do not close or refresh this page.
          </p>
        </div>
      )}

      {/* Page Header */}
      <div className="space-y-4 max-w-xl">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Step 2 of 2
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          Order Checkout
        </h1>
        <p className="font-sans text-sm text-neutral-dark/70 leading-relaxed">
          Provide your delivery details below, then pay securely online or
          place your order on WhatsApp.
        </p>
        <div className="w-16 h-[1.5px] bg-primary mt-2" />
      </div>

      {onlinePaymentConfigured === false && (
        <div className="border border-accent bg-accent/10 p-5 font-sans text-sm text-neutral-dark animate-fade-in">
          <p className="font-bold">Online payment is not configured yet.</p>
          <p className="text-neutral-dark/70 text-xs mt-1 leading-relaxed">
            We are not able to accept card/UPI payment on the website right
            now. Please place your order on WhatsApp using the button below —
            our team will confirm price, delivery and payment with you there.
          </p>
        </div>
      )}

      {paymentState === "failure" && paymentError && (
        <div className="border border-red-300 bg-red-50 p-5 font-sans text-sm text-red-800 animate-fade-in">
          <p className="font-bold">Payment did not go through.</p>
          <p className="text-xs mt-1 leading-relaxed">{paymentError}</p>
          <p className="text-xs mt-1 leading-relaxed">
            Your cart is saved — you can try paying again or order on WhatsApp.
          </p>
        </div>
      )}

      {paymentState === "idle" && paymentError && (
        <div className="border border-neutral-dark/15 bg-neutral-light p-5 font-sans text-xs text-neutral-dark/80 animate-fade-in">
          {paymentError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Customer Form */}
        <div className="lg:col-span-7 bg-neutral-light border border-neutral-dark/10 p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-neutral-dark">
              Delivery Information
            </h2>
            <p className="font-sans text-xs text-neutral-dark/60">
              Please enter the shipping address where you would like the items delivered.
            </p>
          </div>

          <form onSubmit={handlePayOnline} className="space-y-4 font-sans text-xs">
            {/* Full Name */}
            <div className="space-y-1">
              <label htmlFor="name" className="block font-bold text-neutral-dark uppercase tracking-wider">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={customer.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none ${
                  errors.name ? "border-red-500" : "border-neutral-dark/10"
                }`}
              />
              {errors.name && <p className="text-red-500 text-[11px] mt-0.5">{errors.name}</p>}
            </div>

            {/* Phone + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="phone" className="block font-bold text-neutral-dark uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={customer.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none ${
                    errors.phone ? "border-red-500" : "border-neutral-dark/10"
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-[11px] mt-0.5">{errors.phone}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="email" className="block font-bold text-neutral-dark uppercase tracking-wider">
                  Email <span className="text-neutral-dark/40">(Optional)</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none ${
                    errors.email ? "border-red-500" : "border-neutral-dark/10"
                  }`}
                />
                {errors.email && <p className="text-red-500 text-[11px] mt-0.5">{errors.email}</p>}
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1">
              <label htmlFor="address" className="block font-bold text-neutral-dark uppercase tracking-wider">
                Shipping Address
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                value={customer.address}
                onChange={handleChange}
                placeholder="House / Flat No., Street, Area"
                className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none resize-none ${
                  errors.address ? "border-red-500" : "border-neutral-dark/10"
                }`}
              />
              {errors.address && <p className="text-red-500 text-[11px] mt-0.5">{errors.address}</p>}
            </div>

            {/* City & Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="city" className="block font-bold text-neutral-dark uppercase tracking-wider">
                  City / Location
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={customer.city}
                  onChange={handleChange}
                  placeholder="New Delhi"
                  className="w-full bg-white border border-neutral-dark/10 px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="notes" className="block font-bold text-neutral-dark uppercase tracking-wider">
                  Special Notes <span className="text-neutral-dark/40">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="notes"
                  name="notes"
                  value={customer.notes}
                  onChange={handleChange}
                  placeholder="e.g. Urgent dispatch requested"
                  className="w-full bg-white border border-neutral-dark/10 px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none"
                />
              </div>
            </div>

            <button type="submit" className="hidden" />
          </form>
        </div>

        {/* Right Column: Order Items Summary & Submit */}
        <div className="lg:col-span-5 border border-neutral-dark/10 bg-white p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-neutral-dark/10 pb-4">
            <h2 className="font-serif text-2xl font-bold text-neutral-dark">
              Order Breakdown
            </h2>
            <span className="font-sans text-xs bg-primary text-white px-2.5 py-0.5 font-bold">
              {totalItems} items
            </span>
          </div>

          {/* Line items list */}
          <div className="max-h-80 overflow-y-auto space-y-4 pr-1 divide-y divide-neutral-dark/5">
            {cartItems.map((item) => (
              <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between font-sans text-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-neutral-light border border-neutral-dark/10 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-dark line-clamp-1">{item.name}</h4>
                    <p className="text-neutral-dark/60 text-[11px]">
                      {item.size ? `Size: ${item.size}` : ""}{item.color ? ` • ${item.color}` : ""}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-neutral-dark block">Qty: {item.quantity}</span>
                  <span className="text-neutral-dark/60 text-[11px]">
                    {item.price !== null
                      ? inr(item.price * item.quantity)
                      : "Enquire for price"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full h-[1px] bg-neutral-dark/10" />

          {/* Pricing summary. Display estimate only — the payable amount is
              recomputed on the server from database prices. */}
          <div className="space-y-2 bg-neutral-light p-4 border border-neutral-dark/10 font-sans text-xs text-neutral-dark/70">
            <div className="flex justify-between font-semibold text-neutral-dark">
              <span>Subtotal</span>
              <span>
                {estimatedSubtotal !== null ? (
                  inr(estimatedSubtotal)
                ) : (
                  <span className="font-serif italic text-primary">Catalog Inquiry</span>
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{estimatedSubtotal !== null ? "Included" : "Confirmed on WhatsApp"}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-neutral-dark/50">
              {estimatedSubtotal !== null
                ? "* Final amount is confirmed on our server from current product prices before payment. Prices include taxes; shipping is included."
                : "* Some items are priced on enquiry. Online payment needs a listed price for every item — otherwise please order on WhatsApp."}
            </p>
          </div>

          {/* Submit Actions */}
          <div className="pt-2 space-y-3">
            <button
              onClick={handlePayOnline}
              disabled={isProcessing || onlinePaymentConfigured === false}
              className="w-full text-center py-4 text-xs font-bold tracking-widest uppercase bg-accent text-neutral-dark hover:bg-[#e6b420] transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {paymentState === "creating"
                ? "Preparing Payment…"
                : paymentState === "awaiting-payment"
                  ? "Complete Payment in the Window…"
                  : paymentState === "verifying"
                    ? "Verifying Payment…"
                    : onlinePaymentConfigured === false
                      ? "Online Payment Not Available"
                      : estimatedSubtotal !== null
                        ? `Pay ${inr(estimatedSubtotal)} Securely`
                        : "Pay Online"}
            </button>

            <WhatsAppCTA
              message={whatsappMessage()}
              variant="outline"
              className="w-full py-4"
            >
              Order on WhatsApp Instead
            </WhatsAppCTA>

            <p className="text-center text-[10px] text-neutral-dark/40 font-sans">
              * Online payments are processed securely by Razorpay (UPI, cards,
              netbanking, wallets). Your order is confirmed only after payment
              verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
