import React from "react";
import Link from "next/link";
import { Product } from "@/lib/products";
import AddToCartButton from "@/components/AddToCartButton";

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
    <div className="group border border-neutral-dark/10 bg-white flex flex-col h-full shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out relative rounded-xs overflow-hidden">
      {/* Premium Hover Card Border Effect */}
      <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 transition-colors duration-300 pointer-events-none z-10" />

      {/* Product Image Container */}
      <div className="relative aspect-square min-h-[220px] w-full overflow-hidden bg-neutral-light/50 p-4 block">
        {/* Top-Left Rating Overlay Badge */}
        {product.rating && (
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-neutral-dark/10 text-neutral-dark font-sans text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs flex items-center space-x-1 z-20">
            <span className="text-accent text-xs">★</span>
            <span className="font-bold">{product.rating.score}</span>
            <span className="text-neutral-dark/40 text-[10px]">({product.rating.count}+)</span>
          </div>
        )}

        {/* Product Image details link */}
        <Link href={`/product/${product.slug}`} className="block w-full h-full relative">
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
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-104"
            loading="lazy"
          />
        </Link>
      </div>

      {/* Info Details Section */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-lg font-bold text-neutral-dark group-hover:text-primary transition-colors duration-200 line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="font-sans text-[11px] text-neutral-dark/50 font-medium">
            {sizeSummary}{colorSummary}
          </p>
        </div>

        <div className="space-y-4 pt-2">
          {/* Price & Discount Row */}
          <div className="flex items-center justify-between border-t border-neutral-dark/5 pt-3">
            {product.price !== null ? (
              <div className="flex items-center space-x-2 font-sans">
                <span className="font-extrabold text-base text-neutral-dark">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-neutral-dark/40 line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
                {product.discountPercent && (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/50 px-1.5 py-0.5 rounded-xs uppercase tracking-wider">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>
            ) : (
              <span className="font-serif text-sm font-semibold italic text-primary">
                Enquire for price
              </span>
            )}
          </div>

          {/* Full-width Gold Add to Cart Action */}
          <AddToCartButton
            product={product}
            className="w-full font-sans font-bold uppercase tracking-widest text-[11px] bg-accent text-neutral-dark hover:bg-[#e6b420] transition-colors py-3 shadow-xs cursor-pointer rounded-xs"
          />
        </div>
      </div>
    </div>
  );
}
