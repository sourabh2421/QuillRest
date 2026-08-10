"use client";

import React, { useState } from "react";
import { categories } from "@/lib/products";
import type { Product } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

interface ShopClientProps {
  initialProducts: Product[];
}

export default function ShopClient({ initialProducts }: ShopClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Filter products based on active category
  const filteredProducts =
    activeCategory === "all"
      ? initialProducts
      : initialProducts.filter((p) => p.categorySlug === activeCategory || p.category === activeCategory);

  // Get active category details
  const activeCategoryInfo = categories.find((c) => c.slug === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 space-y-12">
      {/* Shop Header */}
      <div className="text-center max-w-xl mx-auto space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          {activeCategory === "all" ? "The Collection" : activeCategoryInfo?.name}
        </h1>
        <p className="font-sans text-sm text-neutral-dark/70 leading-relaxed">
          {activeCategory === "all"
            ? "Explore our full range of sleep and posture solutions, from waterproof mattress protectors and travel accessories to memory foam cushions."
            : activeCategoryInfo?.description}
        </p>
        <div className="w-12 h-[1px] bg-neutral-dark/20 mx-auto pt-2" />
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-3 py-4 border-y border-neutral-dark/5">
        {/* 'All' filter button */}
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-5 py-2.5 font-sans text-xs uppercase tracking-wider font-semibold transition-all duration-300 border rounded-none cursor-pointer ${
            activeCategory === "all"
              ? "bg-primary text-white border-primary"
              : "bg-white text-neutral-dark border-neutral-dark/10 hover:border-neutral-dark/30"
          }`}
        >
          All Products
        </button>

        {/* Category-specific filter buttons */}
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveCategory(cat.slug)}
            className={`px-5 py-2.5 font-sans text-xs uppercase tracking-wider font-semibold transition-all duration-300 border rounded-none cursor-pointer ${
              activeCategory === cat.slug
                ? "bg-primary text-white border-primary"
                : "bg-white text-neutral-dark border-neutral-dark/10 hover:border-neutral-dark/30"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product Grid Area */}
      <div className="pt-4">
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}
