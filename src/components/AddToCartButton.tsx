"use client";

import React, { useRef, useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { Product } from "@/lib/products";
import { gsap } from "@/lib/gsap-config";

interface AddToCartButtonProps {
  product: Product;
  selectedSize?: string;
  selectedColor?: string;
  quantity?: number;
  className?: string;
}

export default function AddToCartButton({
  product,
  selectedSize,
  selectedColor,
  quantity = 1,
  className = "",
}: AddToCartButtonProps) {
  const [isAdded, setIsAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleAddToCart = () => {
    addItem({
      slug: product.slug,
      name: product.name,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity,
      price: product.price,
    });

    setIsAdded(true);

    // GSAP micro-interaction pulse on button
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0.96 },
        { scale: 1, duration: 0.3, ease: "back.out(2)" }
      );
    }

    // Revert state back after 1.2s
    setTimeout(() => {
      setIsAdded(false);
    }, 1200);
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleAddToCart}
      className={`inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider text-xs transition-all duration-300 px-6 py-4 cursor-pointer select-none border border-neutral-dark/20 ${
        isAdded
          ? "bg-green-600 text-white border-green-600"
          : "bg-neutral-dark text-white hover:bg-neutral-dark/90 active:scale-98"
      } ${className}`}
    >
      {isAdded ? (
        <span className="inline-flex items-center">
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
          Added to Cart
        </span>
      ) : (
        <span className="inline-flex items-center">
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          Add to Cart
        </span>
      )}
    </button>
  );
}
