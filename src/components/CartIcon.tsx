"use client";

import React, { useRef } from "react";
import { useCartStore, useIsClient } from "@/lib/cart-store";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

export default function CartIcon() {
  const isClient = useIsClient();
  const totalItems = useCartStore((state) => state.getTotalItems());
  const toggleDrawer = useCartStore((state) => state.toggleDrawer);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const prevCountRef = useRef(0);

  // Pulse animation when item count increases
  useGSAP(
    () => {
      if (isClient && totalItems > prevCountRef.current && badgeRef.current) {
        gsap.fromTo(
          badgeRef.current,
          { scale: 1.6 },
          { scale: 1, duration: 0.5, ease: "back.out(2)" }
        );
      }
      prevCountRef.current = totalItems;
    },
    { dependencies: [totalItems, isClient] }
  );

  const itemCount = isClient ? totalItems : 0;

  return (
    <button
      onClick={() => toggleDrawer()}
      className="relative p-2 text-neutral-dark hover:text-primary transition-colors cursor-pointer focus:outline-hidden"
      aria-label="Open Cart"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>

      {itemCount > 0 && (
        <span
          ref={badgeRef}
          className="absolute -top-1 -right-1 bg-accent text-neutral-dark font-sans font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-xs border border-white"
        >
          {itemCount}
        </span>
      )}
    </button>
  );
}
