"use client";

import React from "react";
import Link from "next/link";
import { useCartStore, useIsClient } from "@/lib/cart-store";

export default function CartPage() {
  const isClient = useIsClient();
  const { items, removeItem, updateQuantity, clearCart, getTotalItems } =
    useCartStore();

  const cartItems = isClient ? items : [];
  const totalItems = isClient ? getTotalItems() : 0;

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Order Summary
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          Shopping Cart ({totalItems})
        </h1>
        <div className="w-16 h-[1.5px] bg-primary mt-2" />
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 border border-neutral-dark/10 bg-neutral-light/50 space-y-6">
          <div className="w-20 h-20 bg-white border border-neutral-dark/10 rounded-full flex items-center justify-center mx-auto text-neutral-dark/30">
            <svg
              className="w-10 h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
          <div className="space-y-2 max-w-sm mx-auto">
            <h2 className="font-serif text-2xl font-bold text-neutral-dark">
              Your cart is empty
            </h2>
            <p className="font-sans text-xs text-neutral-dark/60 leading-relaxed">
              Explore our range of memory foam pillows, orthopedic cushions, and waterproof mattress protectors to add items to your cart.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider text-xs bg-primary text-white hover:bg-[#387fa7] transition-all px-8 py-3.5"
          >
            Explore Catalogue
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Cart Line Items */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border border-neutral-dark/10 divide-y divide-neutral-dark/10 bg-white">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                  <div className="flex items-center space-x-5">
                    {/* Thumbnail */}
                    <div className="w-24 h-24 bg-neutral-light border border-neutral-dark/10 shrink-0 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Meta details */}
                    <div className="space-y-1">
                      <Link href={`/product/${item.slug}`}>
                        <h3 className="font-serif text-lg font-bold text-neutral-dark hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <div className="font-sans text-xs text-neutral-dark/60 space-x-2">
                        {item.size && <span>Size: {item.size}</span>}
                        {item.color && <span>• Color: {item.color}</span>}
                      </div>
                      <p className="font-serif text-xs italic text-primary font-medium pt-1">
                        Enquire for price
                      </p>
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8 pt-4 sm:pt-0 border-t sm:border-t-0 border-neutral-dark/5">
                    <div className="inline-flex items-center border border-neutral-dark/20 bg-neutral-light">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 font-sans text-xs text-neutral-dark/70 hover:bg-neutral-dark/10 transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-4 font-sans text-xs font-bold text-neutral-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 font-sans text-xs text-neutral-dark/70 hover:bg-neutral-dark/10 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-neutral-dark/40 hover:text-red-600 transition-colors p-1 cursor-pointer"
                      title="Remove Item"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={clearCart}
                className="font-sans text-xs uppercase tracking-wider text-neutral-dark/50 hover:text-red-600 font-semibold transition-colors cursor-pointer"
              >
                Clear Cart
              </button>
              <Link
                href="/shop"
                className="font-sans text-xs uppercase tracking-wider text-primary font-bold hover:underline"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Right Column: Checkout Summary */}
          <div className="lg:col-span-4 bg-neutral-light border border-neutral-dark/10 p-8 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-neutral-dark">
              Cart Summary
            </h2>
            <div className="w-full h-[1px] bg-neutral-dark/10" />

            <div className="space-y-3 font-sans text-xs">
              <div className="flex justify-between text-neutral-dark/70">
                <span>Total Items</span>
                <span className="font-bold text-neutral-dark">{totalItems}</span>
              </div>
              <div className="flex justify-between text-neutral-dark/70">
                <span>Pricing Model</span>
                <span className="font-serif italic text-primary">Catalog Inquiry</span>
              </div>
              <p className="text-[11px] text-neutral-dark/50 pt-2 leading-relaxed">
                * As products are sourced directly from manufacturer lines, pricing and quantity discounts are finalized during WhatsApp confirmation.
              </p>
            </div>

            <div className="pt-4 space-y-3">
              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center font-sans text-xs uppercase tracking-widest font-bold bg-accent text-neutral-dark hover:bg-[#e6b420] transition-all py-4 shadow-sm"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
