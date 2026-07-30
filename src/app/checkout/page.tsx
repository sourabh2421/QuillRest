"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCartStore, useIsClient } from "@/lib/cart-store";
import WhatsAppCTA from "@/components/WhatsAppCTA";

export default function CheckoutPage() {
  const isClient = useIsClient();
  const { items, getTotalItems } = useCartStore();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    notes: "",
  });

  const cartItems = isClient ? items : [];
  const totalItems = isClient ? getTotalItems() : 0;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  // Build formatted WhatsApp order confirmation query string
  const formatOrderMessage = () => {
    const itemBreakdown = cartItems
      .map((item, index) => {
        const specs = [item.size ? `Size: ${item.size}` : "", item.color ? `Color: ${item.color}` : ""]
          .filter(Boolean)
          .join(", ");
        const specStr = specs ? ` (${specs})` : "";
        return `${index + 1}. ${item.name}${specStr} x ${item.quantity}`;
      })
      .join("\n");

    const customerDetails = `Name: ${customer.name || "[Not provided]"}\nPhone: ${customer.phone || "[Not provided]"}\nAddress: ${customer.address || "[Not provided]"}${customer.city ? `, ${customer.city}` : ""}`;
    const notesStr = customer.notes ? `\nNotes: ${customer.notes}` : "";

    return `Hello Quill Rest! I would like to place an order inquiry for the following items:\n\n*ORDER ITEMS:*\n${itemBreakdown}\n\n*DELIVERY DETAILS:*\n${customerDetails}${notesStr}\n\nPlease confirm availability and final pricing.`;
  };

  /*
   * =========================================================================
   * TODO: Replace WhatsApp confirmation with Razorpay checkout once payment
   * gateway is integrated in future phase.
   *
   * Example integration flow:
   * const handleRazorpayPayment = async () => {
   *   const orderData = await fetch('/api/razorpay/create-order', { ... });
   *   const options = { key: 'RAZORPAY_KEY', amount: orderData.amount, ... };
   *   const rzp = new window.Razorpay(options);
   *   rzp.open();
   * };
   * =========================================================================
   */

  if (isClient && cartItems.length === 0) {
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

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 space-y-12">
      {/* Page Header */}
      <div className="space-y-4 max-w-xl">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Step 2 of 2
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          Order Checkout
        </h1>
        <p className="font-sans text-sm text-neutral-dark/70 leading-relaxed">
          Provide your delivery details below to generate your complete WhatsApp order confirmation.
        </p>
        <div className="w-16 h-[1.5px] bg-primary mt-2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Customer Form */}
        <div className="lg:col-span-7 bg-neutral-light border border-neutral-dark/10 p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-neutral-dark">
              Delivery Information
            </h2>
            <p className="font-sans text-xs text-neutral-dark/60">
              Your details will be formatted into your WhatsApp order request.
            </p>
          </div>

          <div className="space-y-4 font-sans text-xs">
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
                className="w-full bg-white border border-neutral-dark/10 px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label htmlFor="phone" className="block font-bold text-neutral-dark uppercase tracking-wider">
                Phone / WhatsApp Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={customer.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full bg-white border border-neutral-dark/10 px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none"
              />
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
                className="w-full bg-white border border-neutral-dark/10 px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none resize-none"
              />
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
          </div>
        </div>

        {/* Right Column: Order Items Summary & WhatsApp Submit */}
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
                  <span className="font-bold text-neutral-dark">Qty: {item.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full h-[1px] bg-neutral-dark/10" />

          {/* Pricing Note */}
          <div className="space-y-2 bg-neutral-light p-4 border border-neutral-dark/10 font-sans text-xs text-neutral-dark/70">
            <div className="flex justify-between font-semibold text-neutral-dark">
              <span>Subtotal</span>
              <span className="font-serif italic text-primary">Quotes via WhatsApp</span>
            </div>
            <p className="text-[11px] leading-relaxed text-neutral-dark/50">
              * Delivery charges and bulk catalog discounts will be confirmed directly by the sales team on WhatsApp.
            </p>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <WhatsAppCTA
              message={formatOrderMessage()}
              className="w-full text-center py-4 text-xs font-bold tracking-widest shadow-md"
              variant="accent"
            >
              Confirm Order via WhatsApp
            </WhatsAppCTA>
            <p className="text-center text-[10px] text-neutral-dark/40 font-sans mt-2">
              * Clicking opens WhatsApp with your pre-formatted order request.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
