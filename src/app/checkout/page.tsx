"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCartStore, useIsClient, CartItem } from "@/lib/cart-store";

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
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orderSummaryItems, setOrderSummaryItems] = useState<CartItem[]>([]);
  const [orderSummaryCount, setOrderSummaryCount] = useState(0);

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
    if (!customer.address.trim()) newErrors.address = "Shipping address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Capture local order copy for the success page summary before clearing cart
    setOrderSummaryItems(items);
    setOrderSummaryCount(getTotalItems());

    // Generate simulated order ID
    const randomId = "QR-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setIsOrdered(true);
    clearCart();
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

  // 1. Success Order Page
  if (isClient && isOrdered) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-center space-y-8 animate-fadeIn">
        <div className="w-20 h-20 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div className="space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold font-sans text-green-600">
            Order Complete
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
            Thank You For Your Order!
          </h1>
          <p className="font-sans text-sm text-neutral-dark/70 max-w-lg mx-auto leading-relaxed">
            Your order has been received and is currently being processed. Our customer care representative will contact you shortly to finalize payment and shipping.
          </p>
        </div>

        {/* Order Details Summary */}
        <div className="bg-neutral-light border border-neutral-dark/10 p-6 md:p-8 space-y-6 text-left max-w-xl mx-auto">
          <div className="flex justify-between items-center border-b border-neutral-dark/10 pb-4 font-sans text-xs">
            <div>
              <span className="text-neutral-dark/40 uppercase font-bold block text-[10px]">Order Reference</span>
              <span className="text-neutral-dark font-extrabold text-sm">{orderId}</span>
            </div>
            <div className="text-right">
              <span className="text-neutral-dark/40 uppercase font-bold block text-[10px]">Items Sourced</span>
              <span className="text-neutral-dark font-bold">{orderSummaryCount} items</span>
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
                {orderSummaryItems.map((item) => (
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
          Provide your delivery details below to finalize and place your order request.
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
              Please enter the shipping address where you would like the items delivered.
            </p>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-4 font-sans text-xs">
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

            {/* Phone Number */}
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
              <span className="font-serif italic text-primary">Catalog Inquiry</span>
            </div>
            <p className="text-[11px] leading-relaxed text-neutral-dark/50">
              * Delivery charges and bulk catalog discounts will be confirmed directly by the sales team during order verification.
            </p>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              onClick={handlePlaceOrder}
              className="w-full text-center py-4 text-xs font-bold tracking-widest uppercase bg-accent text-neutral-dark hover:bg-[#e6b420] transition-all cursor-pointer shadow-md"
            >
              Place Order
            </button>
            <p className="text-center text-[10px] text-neutral-dark/40 font-sans mt-2">
              * By clicking, your order request is submitted to our team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
