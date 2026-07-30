"use client";

import React, { useState, useRef } from "react";
import { Product } from "@/lib/products";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import AddToCartButton from "@/components/AddToCartButton";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import Link from "next/link";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : ""
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors && product.colors.length > 0 ? product.colors[0] : ""
  );
  const [quantity, setQuantity] = useState<number>(1);

  // Generate 3 mock gallery images based on the main product image path
  const galleryImages = [
    product.image,
    product.image, // Close-up
    product.image, // Packaging/Lifestyle
  ];

  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const mainImageRef = useRef<HTMLImageElement>(null);

  // Animate image crossfade when active image index changes
  useGSAP(
    () => {
      if (mainImageRef.current) {
        gsap.fromTo(
          mainImageRef.current,
          { opacity: 0.1, scale: 0.98 },
          { opacity: 1, scale: 1, duration: 0.4, ease: "power1.out" }
        );
      }
    },
    { dependencies: [activeImageIndex] }
  );

  // Build dynamic message for direct WhatsApp inquiry
  const sizeSpec = selectedSize ? `Size: ${selectedSize}` : "";
  const colorSpec = selectedColor ? `Color: ${selectedColor}` : "";
  const variantString = [sizeSpec, colorSpec].filter(Boolean).join(", ");
  const variantMsg = variantString ? ` [${variantString}]` : "";

  const whatsappMessage = `Hello Quill Rest! I'm interested in inquiring about the product "${
    product.name
  }" (Qty: ${quantity})${variantMsg}. Can you please share pricing and order options?`;

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 space-y-16">
      {/* Breadcrumbs */}
      <nav className="font-sans text-xs uppercase tracking-wider text-neutral-dark/40 flex items-center space-x-2">
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-primary transition-colors">
          Shop
        </Link>
        <span>/</span>
        <span className="text-neutral-dark font-semibold">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Column: Image Gallery */}
        <div className="space-y-4">
          {/* Main Image Container */}
          <div className="border border-neutral-dark/10 aspect-square overflow-hidden bg-neutral-light relative">
            <div className="absolute inset-0 bg-neutral-dark/5 flex items-center justify-center -z-1">
              <span className="font-serif italic text-neutral-dark/10 text-xl">
                {product.name}
              </span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={mainImageRef}
              src={galleryImages[activeImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnails Row */}
          <div className="grid grid-cols-3 gap-4">
            {galleryImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImageIndex(index)}
                className={`relative aspect-square border overflow-hidden bg-neutral-light cursor-pointer transition-all duration-300 ${
                  activeImageIndex === index
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-neutral-dark/10 opacity-70 hover:opacity-100"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-linear-to-t pointer-events-none transition-all duration-300 ${
                    index === 1
                      ? "from-primary/10"
                      : index === 2
                      ? "from-accent/10"
                      : "from-transparent"
                  }`}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img}
                  alt={`${product.name} Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Details Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
              Happinzo Line
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-extrabold text-neutral-dark tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="font-serif text-xl italic text-primary font-medium">
              Enquire for price
            </p>
          </div>

          <div className="w-full h-[1px] bg-neutral-dark/10" />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
              Description
            </h3>
            <p className="font-sans text-sm md:text-base text-neutral-dark/70 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
                Select Size
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 text-xs font-semibold border transition-all duration-300 cursor-pointer font-sans rounded-none ${
                      selectedSize === size
                        ? "bg-primary text-white border-primary"
                        : "bg-white text-neutral-dark border-neutral-dark/10 hover:border-neutral-dark/30"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
                Available Colors
              </h3>
              <div className="flex flex-wrap gap-3 items-center">
                {product.colors.map((color) => {
                  const colorMap: { [key: string]: string } = {
                    Red: "bg-red-600",
                    White: "bg-neutral-100 border border-neutral-300",
                    Gold: "bg-yellow-600",
                    Grey: "bg-gray-500",
                    Black: "bg-neutral-900",
                    Blue: "bg-blue-800",
                    Tan: "bg-[#D2B48C]",
                    Green: "bg-green-700",
                    Pink: "bg-pink-400",
                    Olive: "bg-[#808000]",
                  };

                  const colorClass = colorMap[color] || "bg-neutral-300";

                  return (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`group relative flex items-center justify-center p-1 rounded-full cursor-pointer transition-all duration-200 ${
                        selectedColor === color
                          ? "ring-2 ring-primary ring-offset-2"
                          : "hover:scale-110"
                      }`}
                      title={color}
                    >
                      <span className={`w-6 h-6 rounded-full block ${colorClass}`} />
                      <span className="sr-only">{color}</span>
                    </button>
                  );
                })}
                <span className="font-sans text-xs text-neutral-dark/60 ml-2 font-medium">
                  {selectedColor}
                </span>
              </div>
            </div>
          )}

          {/* Quantity Selector Stepper */}
          <div className="space-y-3">
            <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
              Quantity
            </h3>
            <div className="inline-flex items-center border border-neutral-dark/20 bg-white">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3.5 py-2 font-sans text-sm text-neutral-dark/70 hover:bg-neutral-dark/10 transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="px-5 font-sans text-sm font-bold text-neutral-dark">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3.5 py-2 font-sans text-sm text-neutral-dark/70 hover:bg-neutral-dark/10 transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Dual Action Buttons */}
          <div className="pt-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AddToCartButton
                product={product}
                selectedSize={selectedSize}
                selectedColor={selectedColor}
                quantity={quantity}
                className="w-full text-xs font-bold tracking-wider py-4"
              />
              <WhatsAppCTA
                message={whatsappMessage}
                className="w-full text-center py-4 text-xs font-bold tracking-wider"
                variant="accent"
              >
                Direct Inquiry
              </WhatsAppCTA>
            </div>
            <p className="text-center text-[10px] text-neutral-dark/40 font-sans tracking-wide">
              * Add to Cart saves items to your bag for batch checkout. Direct Inquiry opens WhatsApp immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
