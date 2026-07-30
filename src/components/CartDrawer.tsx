"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useCartStore, useIsClient } from "@/lib/cart-store";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

export default function CartDrawer() {
  const isClient = useIsClient();
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    removeItem,
    updateQuantity,
    getTotalItems,
  } = useCartStore();

  const drawerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!drawerRef.current || !backdropRef.current) return;

      if (isDrawerOpen) {
        // Animate Backdrop in
        gsap.to(backdropRef.current, {
          opacity: 1,
          pointerEvents: "auto",
          duration: 0.3,
          ease: "power2.out",
        });

        // Animate Drawer Slide-in from right
        gsap.to(drawerRef.current, {
          x: "0%",
          duration: 0.4,
          ease: "power3.out",
        });
      } else {
        // Animate Drawer Slide-out
        gsap.to(drawerRef.current, {
          x: "100%",
          duration: 0.35,
          ease: "power3.in",
        });

        // Animate Backdrop out
        gsap.to(backdropRef.current, {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.3,
          ease: "power2.in",
        });
      }
    },
    { dependencies: [isDrawerOpen, isClient] }
  );

  const cartItems = isClient ? items : [];
  const totalCount = isClient ? getTotalItems() : 0;

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        ref={backdropRef}
        onClick={closeDrawer}
        className="fixed inset-0 bg-neutral-dark/40 backdrop-blur-xs opacity-0 pointer-events-none z-50 transition-opacity"
      />

      {/* Slide-in Cart Drawer */}
      <aside
        ref={drawerRef}
        className="fixed top-0 bottom-0 right-0 w-full max-w-md bg-white border-l border-neutral-dark/10 shadow-2xl z-50 transform translate-x-full flex flex-col justify-between"
      >
        {/* Header */}
        <div className="p-6 border-b border-neutral-dark/10 flex items-center justify-between bg-neutral-light/60">
          <div className="flex items-center space-x-3">
            <h2 className="font-serif text-2xl font-bold text-neutral-dark">
              Your Cart
            </h2>
            <span className="font-sans text-xs bg-primary text-white px-2.5 py-0.5 font-bold">
              {totalCount} {totalCount === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            onClick={closeDrawer}
            className="p-2 text-neutral-dark/60 hover:text-neutral-dark transition-colors cursor-pointer"
            aria-label="Close Cart"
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
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Line Items Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 divide-y divide-neutral-dark/10">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-neutral-light border border-neutral-dark/10 rounded-full flex items-center justify-center mx-auto text-neutral-dark/30">
                <svg
                  className="w-8 h-8"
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
              <p className="font-serif italic text-lg text-neutral-dark/60">
                Your cart is currently empty.
              </p>
              <button
                onClick={closeDrawer}
                className="inline-block font-sans text-xs uppercase tracking-wider font-bold text-primary hover:underline cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="pt-4 first:pt-0 flex space-x-4">
                {/* Thumbnail */}
                <div className="w-20 h-20 bg-neutral-light border border-neutral-dark/10 shrink-0 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 space-y-1">
                  <h3 className="font-serif text-sm font-bold text-neutral-dark line-clamp-1">
                    {item.name}
                  </h3>
                  <div className="font-sans text-[11px] text-neutral-dark/60 space-x-2">
                    {item.size && <span>Size: {item.size}</span>}
                    {item.color && <span>• Color: {item.color}</span>}
                  </div>
                  <p className="font-serif text-xs italic text-primary font-medium pt-0.5">
                    Enquire for price
                  </p>

                  {/* Quantity Stepper & Remove Action */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center border border-neutral-dark/10 bg-neutral-light">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-0.5 font-sans text-xs text-neutral-dark/70 hover:bg-neutral-dark/10 transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-3 font-sans text-xs font-bold text-neutral-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-0.5 font-sans text-xs text-neutral-dark/70 hover:bg-neutral-dark/10 transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="font-sans text-[10px] uppercase tracking-wider text-red-500 hover:text-red-700 font-semibold transition-colors cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Actions */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-neutral-dark/10 bg-neutral-light space-y-4">
            <div className="flex justify-between items-center text-xs font-sans">
              <span className="text-neutral-dark/70 uppercase tracking-wider font-semibold">
                Pricing Model
              </span>
              <span className="font-serif italic text-primary font-semibold">
                Quotes provided at checkout
              </span>
            </div>

            <div className="space-y-2">
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="w-full inline-flex items-center justify-center font-sans text-xs uppercase tracking-widest font-bold bg-accent text-neutral-dark hover:bg-[#e6b420] transition-all py-3.5 shadow-xs"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="w-full inline-flex items-center justify-center font-sans text-xs uppercase tracking-widest font-bold border border-neutral-dark/20 text-neutral-dark hover:bg-neutral-dark hover:text-white transition-all py-3"
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
