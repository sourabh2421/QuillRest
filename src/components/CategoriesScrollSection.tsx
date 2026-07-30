"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { categories } from "@/lib/products";

export default function CategoriesScrollSection() {
  const scrollRowRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (scrollRowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRowRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll > 0) {
        setScrollProgress(scrollLeft / maxScroll);
      }
    }
  };

  const scrollLeft = () => {
    if (scrollRowRef.current) {
      scrollRowRef.current.scrollBy({ left: -280, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRowRef.current) {
      scrollRowRef.current.scrollBy({ left: 280, behavior: "smooth" });
    }
  };

  useEffect(() => {
    handleScroll();
  }, []);

  // Determine active indicator segment (4 steps)
  const activeSegment = Math.min(3, Math.floor(scrollProgress * 4));

  return (
    <section className="categories-scroll-section max-w-7xl mx-auto px-5 md:px-12 space-y-6">
      {/* Trust Strip */}
      <div className="flex items-center justify-center space-x-3 text-center">
        <div className="flex -space-x-2 overflow-hidden">
          <div className="inline-block h-7 w-7 rounded-full bg-primary/20 border-2 border-white flex items-center justify-center font-sans font-bold text-[10px] text-primary shadow-xs">
            Q
          </div>
          <div className="inline-block h-7 w-7 rounded-full bg-accent/40 border-2 border-white flex items-center justify-center font-sans font-bold text-[10px] text-neutral-dark shadow-xs">
            R
          </div>
          <div className="inline-block h-7 w-7 rounded-full bg-primary/30 border-2 border-white flex items-center justify-center font-sans font-bold text-[10px] text-primary shadow-xs">
            ★
          </div>
        </div>
        <span className="font-sans text-xs text-neutral-dark/70 font-semibold tracking-wide">
          Trusted by 50,000+ happy sleepers
        </span>
      </div>

      {/* Header & Navigation Arrows Row */}
      <div className="flex items-center justify-between border-b border-neutral-dark/10 pb-4">
        <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-dark tracking-tight">
          All Categories
        </h2>

        {/* Circular Arrow Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={scrollLeft}
            aria-label="Scroll left"
            className="w-9 h-9 rounded-full border border-neutral-dark/20 flex items-center justify-center text-neutral-dark hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 cursor-pointer active:scale-95 shadow-2xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={scrollRight}
            aria-label="Scroll right"
            className="w-9 h-9 rounded-full border border-neutral-dark/20 flex items-center justify-center text-neutral-dark hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 cursor-pointer active:scale-95 shadow-2xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scrollable Category Row */}
      <div
        ref={scrollRowRef}
        onScroll={handleScroll}
        className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none py-3 scroll-smooth px-1"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/shop/${category.slug}`}
            className="snap-start shrink-0 w-36 sm:w-48 md:w-52 flex flex-col items-center text-center group cursor-pointer"
          >
            {/* Image Container with subtle hover scale */}
            <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-2xl bg-neutral-light border border-neutral-dark/10 p-3.5 flex items-center justify-center overflow-hidden shadow-2xs group-hover:shadow-md transition-all duration-300 transform group-hover:scale-[1.03] relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover rounded-xl"
                loading="lazy"
              />
            </div>

            {/* Category Name */}
            <h3 className="font-serif font-bold text-neutral-dark text-sm sm:text-base md:text-lg group-hover:text-primary transition-colors duration-200 mt-3 line-clamp-1">
              {category.name}
            </h3>

            {/* Starting Price Tag */}
            {category.startingPrice && (
              <p className="font-sans text-[11px] sm:text-xs text-neutral-dark/50 font-medium mt-0.5">
                Starting @ ₹{category.startingPrice}
              </p>
            )}
          </Link>
        ))}
      </div>

      {/* Scroll Progress Indicator Dots */}
      <div className="flex items-center justify-center space-x-1.5 pt-2">
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className={`transition-all duration-300 ${
              activeSegment === index
                ? "bg-primary w-6 h-1.5 rounded-full"
                : "bg-neutral-dark/20 w-1.5 h-1.5 rounded-full"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
