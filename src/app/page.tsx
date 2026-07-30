"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";
import Link from "next/link";
import SleepQuiz from "@/components/SleepQuiz";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  // Stagger animation for categories on scroll
  useGSAP(
    () => {
      if (categoriesRef.current) {
        const cards = categoriesRef.current.querySelectorAll(".category-card-wrap");
        gsap.fromTo(
          cards,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: categoriesRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Stagger animation for featured products on scroll
      if (featuredRef.current) {
        const cards = featuredRef.current.querySelectorAll(".product-card-wrap");
        gsap.fromTo(
          cards,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: featuredRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Trust strip reveal
      if (trustRef.current) {
        const items = trustRef.current.querySelectorAll(".trust-item");
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "power1.out",
            scrollTrigger: {
              trigger: trustRef.current,
              start: "top 92%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  // Display first 4 products for featured section
  const featuredProducts = products.filter((p) =>
    [
      "waterproof-mattress-protector",
      "u-shape-travel-pillow",
      "contour-memory-foam-pillow",
      "donut-pillow",
    ].includes(p.slug)
  );

  return (
    <div ref={containerRef} className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <Hero />

      {/* Trust Strip */}
      <section ref={trustRef} className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 py-8 border-y border-neutral-dark/10 bg-neutral-light/50 text-center">
          <div className="trust-item space-y-2 p-4">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="font-serif text-lg font-bold text-neutral-dark">Premium Memory Foam</h4>
            <p className="font-sans text-xs text-neutral-dark/60 leading-relaxed max-w-xs mx-auto">
              Contour-adjusting high density memory foam sourced for orthopedic support.
            </p>
          </div>

          <div className="trust-item space-y-2 p-4 border-y md:border-y-0 md:border-x border-neutral-dark/10">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h4 className="font-serif text-lg font-bold text-neutral-dark">Waterproof Protection</h4>
            <p className="font-sans text-xs text-neutral-dark/60 leading-relaxed max-w-xs mx-auto">
              Terry cotton layers with dynamic TPU coating prevent spills and allergen buildup.
            </p>
          </div>

          <div className="trust-item space-y-2 p-4">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-serif text-lg font-bold text-neutral-dark">Made for Pure Comfort</h4>
            <p className="font-sans text-xs text-neutral-dark/60 leading-relaxed max-w-xs mx-auto">
              Flat minimal styling, breathable microtextures, and chemical-free materials.
            </p>
          </div>
        </div>
      </section>

      {/* Category Highlights Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 space-y-8 md:space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
            Explore Range
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
            Shop by Category
          </h2>
          <div className="w-12 h-1 bg-accent mx-auto mt-2" />
        </div>

        <div
          ref={categoriesRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {categories.map((category) => (
            <div key={category.slug} className="category-card-wrap">
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </section>

      {/* Sleep Guide & Pillow Finder Quiz */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
            Sleep Assessment
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
            Find Your Perfect Match
          </h2>
          <div className="w-12 h-1 bg-accent mx-auto mt-2" />
        </div>
        <SleepQuiz />
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 space-y-8 md:space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-dark/10 pb-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
              Best Sellers
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-dark tracking-tight">
              Featured Comforts
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center text-xs uppercase tracking-wider font-bold text-primary hover:text-[#387fa7] mt-4 md:mt-0 transition-colors duration-200"
          >
            View All Products
            <svg
              className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div
          ref={featuredRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {featuredProducts.map((product) => (
            <div key={product.slug} className="product-card-wrap">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Brand Ethos Strip */}
      <section className="bg-neutral-light py-16 md:py-20 px-5 md:px-12 border-y border-neutral-dark/10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
            Our Mission
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-dark tracking-tight leading-snug">
            “True comfort lies in the details. We build sleep and posture solutions that merge physical relief with pure material luxury.”
          </h3>
          <div className="w-10 h-[1.5px] bg-neutral-dark/30 mx-auto" />
          <p className="font-sans text-xs uppercase tracking-widest text-neutral-dark/50">
            SOURCED & DISTRIBUTED BY HAPPINZO LINE
          </p>
        </div>
      </section>
    </div>
  );
}
