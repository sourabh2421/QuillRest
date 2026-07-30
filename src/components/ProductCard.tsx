import React from "react";
import Link from "next/link";
import { Product } from "@/lib/products";
import WhatsAppCTA from "./WhatsAppCTA";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Format sizes for summary text
  const sizeSummary =
    product.sizes && product.sizes.length > 0
      ? `${product.sizes.length} size${product.sizes.length > 1 ? "s" : ""} available`
      : "Standard size";

  // Format colors for summary text
  const colorSummary =
    product.colors && product.colors.length > 0
      ? ` • ${product.colors.length} color${product.colors.length > 1 ? "s" : ""}`
      : "";

  return (
    <div className="group border border-neutral-dark/10 bg-white flex flex-col h-full hover:shadow-lg transition-all duration-300">
      {/* Product Image and Details Link */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square min-h-[220px] w-full overflow-hidden bg-neutral-light block border-b border-neutral-dark/10"
      >
        {/* Fallback label */}
        <div className="absolute inset-0 bg-neutral-dark/5 flex items-center justify-center -z-1">
          <span className="font-serif italic text-neutral-dark/20 text-sm px-4 text-center">
            {product.name}
          </span>
        </div>

        {/* Product Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
          loading="lazy"
        />

        {/* Quick View Tag on Hover */}
        <div className="absolute inset-x-0 bottom-0 bg-neutral-dark/70 text-white font-sans text-[10px] uppercase tracking-widest text-center py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          View Product Details
        </div>
      </Link>

      {/* Info Details Section */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-1">
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-lg font-bold text-neutral-dark group-hover:text-primary transition-colors duration-200 line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="font-sans text-[11px] text-neutral-dark/50">
            {sizeSummary}{colorSummary}
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {/* Price Label */}
          <div className="flex items-center justify-between border-t border-neutral-dark/5 pt-3">
            <span className="font-sans text-xs text-neutral-dark/60">Price</span>
            <span className="font-serif text-sm font-semibold italic text-primary">
              Enquire for price
            </span>
          </div>

          {/* Quick Enquire button */}
          <WhatsAppCTA
            message={`Hello Quill Rest! I'm interested in the "${product.name}". Could you please provide details about pricing and availability?`}
            className="w-full text-center"
            variant="primary"
          >
            Enquire via WhatsApp
          </WhatsAppCTA>
        </div>
      </div>
    </div>
  );
}
