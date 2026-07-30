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
      className="group block border border-neutral-dark/5 bg-white shadow-xs hover:shadow-md transition-all duration-500 ease-out overflow-hidden flex flex-col h-full relative"
    >
      {/* Premium Hover Card Border Effect */}
      <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 transition-colors duration-500 pointer-events-none z-10" />

      {/* Image Container with explicit height fallback for mobile */}
      <div className="relative aspect-3/2 min-h-[185px] sm:min-h-[210px] w-full bg-neutral-light overflow-hidden">
        {/* Fallback label */}
        <div className="absolute inset-0 bg-neutral-dark/5 flex items-center justify-center -z-1">
          <span className="font-serif italic text-neutral-dark/10 text-lg">
            {category.name}
          </span>
        </div>
        
        {/* Real category image with sophisticated scale overlay */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Soft shadow overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-neutral-dark/10 to-transparent opacity-60 pointer-events-none" />
      </div>

      {/* Info details with premium layout */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-neutral-dark/40">
              Premium Range
            </span>
          </div>
          <h3 className="font-serif text-xl md:text-2xl font-bold text-neutral-dark group-hover:text-primary transition-colors duration-300">
            {category.name}
          </h3>
          <p className="font-sans text-xs text-neutral-dark/60 leading-relaxed line-clamp-2">
            {category.description}
          </p>
        </div>

        <div className="pt-2 flex items-center text-xs uppercase tracking-widest font-extrabold text-primary group-hover:text-neutral-dark transition-colors duration-300">
          <span>Explore Catalog</span>
          <svg
            className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1.5 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
