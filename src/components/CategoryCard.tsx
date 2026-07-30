import React from "react";
import Link from "next/link";
import { Category } from "@/lib/products";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/shop/${category.slug}`}
      className="group block border border-neutral-dark/10 bg-white hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      {/* Image Container with explicit height fallback for mobile */}
      <div className="relative aspect-3/2 min-h-[180px] sm:min-h-[200px] w-full bg-neutral-light overflow-hidden border-b border-neutral-dark/10">
        {/* Fallback label */}
        <div className="absolute inset-0 bg-neutral-dark/5 flex items-center justify-center -z-1">
          <span className="font-serif italic text-neutral-dark/20 text-lg">
            {category.name}
          </span>
        </div>
        
        {/* Real category image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
          loading="lazy"
        />
      </div>

      {/* Info details */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-2">
        <div>
          <h3 className="font-serif text-xl font-bold text-neutral-dark group-hover:text-primary transition-colors duration-300">
            {category.name}
          </h3>
          <p className="font-sans text-xs text-neutral-dark/60 mt-1 leading-relaxed line-clamp-2">
            {category.description}
          </p>
        </div>
        <div className="pt-2 flex items-center text-xs uppercase tracking-wider font-bold text-primary group-hover:translate-x-1 transition-all duration-300">
          <span>Explore Products</span>
          <svg
            className="w-4 h-4 ml-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
