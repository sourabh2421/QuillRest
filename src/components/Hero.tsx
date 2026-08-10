"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import HeroCollage from "./HeroCollage";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});

  const handleImageLoad = (id: number) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  // Determine if all required images are loaded
  const allLoaded = Object.keys(loadedImages).length === 6 && Object.values(loadedImages).every(Boolean);

  // Fallback safety timer to force load animation state if browser load events get cached or missed
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadedImages({ 1: true, 2: true, 3: true, 4: true, 5: true, 6: true });
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useGSAP(
    () => {
      if (!allLoaded) return;

      // 1. Entrance animation sequence for hero content & collage
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });

      // Entrance sequence for text details
      tl.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.3"
        );

      // Staggered entrance choreography for the 6 collage elements
      tl.fromTo(
        ".collage-item-1",
        { x: -120, opacity: 0, scale: 0.75 },
        { x: 0, y: 0, opacity: 1, scale: 1, rotate: -6, duration: 1, ease: "power3.out" },
        "-=0.6"
      )
        .fromTo(
          ".collage-item-2",
          { x: 160, opacity: 0, scale: 0.8 },
          { x: 0, y: 0, opacity: 1, scale: 1, rotate: 8, duration: 1, ease: "power3.out" },
          "-=0.9"
        )
        .fromTo(
          ".collage-item-3",
          { y: -140, opacity: 0, rotate: -15 },
          { x: 0, y: 0, opacity: 1, scale: 1, rotate: -15, duration: 1, ease: "power3.out" },
          "-=0.9"
        )
        .fromTo(
          ".collage-item-4",
          { y: 140, opacity: 0, rotate: 12 },
          { x: 0, y: 0, opacity: 1, scale: 1, rotate: 12, duration: 1, ease: "power3.out" },
          "-=0.9"
        )
        .fromTo(
          ".collage-item-5",
          { x: 120, y: -100, opacity: 0, scale: 0.7 },
          { x: 0, y: 0, opacity: 1, scale: 1, rotate: 15, duration: 1, ease: "power3.out" },
          "-=0.9"
        )
        .fromTo(
          ".collage-item-6",
          { x: -120, y: 100, opacity: 0, scale: 0.7 },
          { x: 0, y: 0, opacity: 1, scale: 1, rotate: -10, duration: 1, ease: "power3.out" },
          "-=0.9"
        );

      // Continuous float animation at rest
      gsap.to(imageContainerRef.current, {
        y: "+=8",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 2. Additive Scroll-Linked Parallax (Desktop >= 768px & prefers-reduced-motion: no-preference)
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          // Background pattern: moves slowest, subtle vertical drift
          gsap.to(".hero-bg-pattern", {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          // Product collage: moves at a moderate speed, opposite direction of scroll
          gsap.to(".hero-product-collage", {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          // Text column: moves fastest and fades out as it exits
          gsap.to(".hero-text-column", {
            yPercent: -35,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "60% top",
              scrub: true,
            },
          });
        }
      );
    },
    { dependencies: [allLoaded], scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="hero-section relative min-h-[85vh] flex items-center bg-neutral-light border-b border-neutral-dark/10 py-12 sm:py-16 md:py-24 px-5 md:px-12 overflow-hidden"
    >
      {/* Background Dot Pattern (Background Layer) */}
      <DotPattern
        width={24}
        height={24}
        cx={2}
        cy={2}
        cr={1.5}
        className={cn(
          "hero-bg-pattern fill-neutral-400/35 [mask-image:radial-gradient(650px_circle_at_center,white,transparent)] pointer-events-none"
        )}
      />

      {/* Background Accent Mesh */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-primary/10 rounded-full filter blur-3xl pointer-events-none -z-1" />
      <div className="absolute bottom-10 right-1/3 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl pointer-events-none -z-1" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        {/* Left Content Column / Foreground Layer */}
        <div className="hero-text-column lg:col-span-5 space-y-6 max-w-xl order-1 lg:order-1 text-center lg:text-left">
          <span className="inline-block text-xs uppercase tracking-widest font-sans font-bold text-primary bg-primary/10 px-3 py-1">
            Sourced from Happinzo Line
          </span>
          <h1
            ref={titleRef}
            className="font-serif text-4xl sm:text-5xl md:text-7xl font-extrabold text-neutral-dark tracking-tight leading-tight opacity-0"
          >
            Rest, Redefined.
          </h1>
          <p
            ref={subtitleRef}
            className="font-sans text-sm sm:text-base md:text-lg text-neutral-dark/70 leading-relaxed opacity-0"
          >
            Experience premium ergonomic memory foam pillows, orthopedic cushions, and terry cotton waterproof mattress protectors crafted for ultimate support.
          </p>
          <div ref={ctaRef} className="pt-2 sm:pt-4 flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 opacity-0">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider text-xs bg-accent text-neutral-dark hover:bg-[#e6b420] transition-all duration-300 px-6 sm:px-8 py-3.5 sm:py-4 active:scale-98 shadow-md hover:shadow-lg"
            >
              Shop the Collection
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider text-xs border border-neutral-dark/20 text-neutral-dark hover:bg-neutral-dark hover:text-white transition-all duration-300 px-6 sm:px-8 py-3.5 sm:py-4 active:scale-98"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Right Visual Column / Midground Layer */}
        <div
          ref={imageContainerRef}
          className="hero-product-collage lg:col-span-7 relative flex flex-col items-center justify-center order-2 lg:order-2 w-full"
        >
          <div className="w-full">
            <HeroCollage onImageLoad={handleImageLoad} />
          </div>
        </div>
      </div>
    </section>
  );
}
