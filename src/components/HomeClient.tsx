"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import Hero from "@/components/Hero";
import CategoriesScrollSection from "@/components/CategoriesScrollSection";
import TestimonialsMarquee from "@/components/TestimonialsMarquee";
import ParallaxScrollFeatureSection from "@/components/ui/parallax-scroll-feature-section";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import SleepQuiz from "@/components/SleepQuiz";
import type { Product } from "@/lib/products";

interface HomeClientProps {
  initialProducts: Product[];
}

export default function HomeClient({ initialProducts }: HomeClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const bestsellerRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  // Filter bestseller products dataset
  const bestsellerProducts = initialProducts.filter((p) => p.bestseller);

  // Scroll animations setup
  useGSAP(
    () => {
      // Trust strip reveal animation on scroll
      if (trustRef.current) {
        const items = trustRef.current.querySelectorAll(".trust-item");
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: trustRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Stagger animation for Best Sellers on scroll into view
      if (bestsellerRef.current) {
        const cards = bestsellerRef.current.querySelectorAll(".bestseller-card-wrap");
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bestsellerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Section reveal animation for All Categories on scroll
      if (categoriesRef.current) {
        gsap.fromTo(
          categoriesRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: categoriesRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Trust Strip Section */}
      <section ref={trustRef} className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
          <div className="trust-item bg-white rounded-2xl border border-neutral-dark/10 shadow-xs p-6 md:p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center space-y-3">
            <div className="w-14 h-14 bg-primary/8 border border-primary/15 text-primary rounded-2xl flex items-center justify-center mb-1 shadow-2xs">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="font-serif text-xl font-bold text-neutral-dark">Premium Memory Foam</h4>
            <p className="font-sans text-xs md:text-sm text-neutral-dark/70 leading-relaxed max-w-[220px] mx-auto">
              Contour-adjusting high density memory foam sourced for orthopedic support.
            </p>
          </div>

          <div className="trust-item bg-white rounded-2xl border border-neutral-dark/10 shadow-xs p-6 md:p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center space-y-3">
            <div className="w-14 h-14 bg-accent/15 border border-accent/30 text-neutral-dark rounded-2xl flex items-center justify-center mb-1 shadow-2xs">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h4 className="font-serif text-xl font-bold text-neutral-dark">Waterproof Protection</h4>
            <p className="font-sans text-xs md:text-sm text-neutral-dark/70 leading-relaxed max-w-[220px] mx-auto">
              Terry cotton layers with dynamic TPU coating prevent spills and allergen buildup.
            </p>
          </div>

          <div className="trust-item bg-white rounded-2xl border border-neutral-dark/10 shadow-xs p-6 md:p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center space-y-3">
            <div className="w-14 h-14 bg-primary/8 border border-primary/15 text-primary rounded-2xl flex items-center justify-center mb-1 shadow-2xs">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-serif text-xl font-bold text-neutral-dark">Made for Pure Comfort</h4>
            <p className="font-sans text-xs md:text-sm text-neutral-dark/70 leading-relaxed max-w-[220px] mx-auto">
              Flat minimal styling, breathable microtextures, and chemical-free materials.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Best Sellers Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 space-y-8 md:space-y-10">
        <div className="flex items-center justify-between border-b border-neutral-dark/10 pb-4">
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-neutral-dark tracking-tight">
            Best Sellers
          </h2>
          <Link
            href="/shop"
            className="group inline-flex items-center text-xs uppercase tracking-wider font-bold text-primary hover:text-primary/80 transition-colors duration-200"
          >
            View all →
          </Link>
        </div>

        {bestsellerProducts.length > 0 ? (
          <div
            ref={bestsellerRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {bestsellerProducts.map((product) => (
              <div key={product.slug} className="bestseller-card-wrap h-full">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed border-neutral-dark/10">
            <p className="font-serif italic text-base text-neutral-dark/50">
              No bestseller products selected yet. Check out our full collection in the shop.
            </p>
          </div>
        )}
      </section>

      {/* 4. All Categories Horizontal Scroll Section */}
      <div ref={categoriesRef}>
        <CategoriesScrollSection />
      </div>

      {/* 5. Testimonials Infinite Marquee Section */}
      <TestimonialsMarquee />

      {/* 6. Parallax Scroll Feature Section */}
      <ParallaxScrollFeatureSection />

      {/* 7. Sleep Guide & Pillow Finder Quiz */}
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
        <SleepQuiz products={initialProducts} />
      </section>

      {/* 8. Brand Ethos Strip */}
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
