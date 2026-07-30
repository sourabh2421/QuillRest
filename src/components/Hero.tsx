"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      // Entrance sequence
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
        )
        .fromTo(
          imageContainerRef.current,
          { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.2)" },
          "-=0.7"
        );

      // Gentle continuous floating levitation effect for spatial depth
      gsap.to(imageRef.current, {
        y: -14,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Synchronized floor shadow pulse
      gsap.to(shadowRef.current, {
        scaleX: 0.85,
        opacity: 0.25,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[85vh] flex items-center bg-neutral-light border-b border-neutral-dark/10 py-12 sm:py-16 md:py-24 px-5 md:px-12 overflow-hidden"
    >
      {/* Background Accent Mesh */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-primary/10 rounded-full filter blur-3xl pointer-events-none -z-1" />
      <div className="absolute bottom-10 right-1/3 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl pointer-events-none -z-1" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-5 space-y-6 max-w-xl">
          <span className="inline-block text-xs uppercase tracking-widest font-sans font-bold text-primary bg-primary/10 px-3 py-1">
            Sourced from Happinzo Line
          </span>
          <h1
            ref={titleRef}
            className="font-serif text-4xl sm:text-5xl md:text-7xl font-extrabold text-neutral-dark tracking-tight leading-tight"
          >
            Rest, Redefined.
          </h1>
          <p
            ref={subtitleRef}
            className="font-sans text-sm sm:text-base md:text-lg text-neutral-dark/70 leading-relaxed"
          >
            Experience premium ergonomic memory foam pillows, orthopedic cushions, and terry cotton waterproof mattress protectors crafted for ultimate support.
          </p>
          <div ref={ctaRef} className="pt-2 sm:pt-4 flex flex-wrap gap-3 sm:gap-4">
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

        {/* Right Visual Column - Floating Image without Static Opacity Blanking */}
        <div
          ref={imageContainerRef}
          className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[400px] sm:min-h-[420px]"
        >
          {/* Floating Product Image with Deep Multi-Layer Drop Shadow */}
          <div className="relative w-full max-w-sm sm:max-w-xl lg:max-w-2xl flex items-center justify-center p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imageRef}
              src="/images/hero-products.png"
              alt="Quill Rest Product Line - Contour Pillow, Protector & Neck Pillow"
              className="w-full h-auto object-contain scale-100 sm:scale-110 lg:scale-125 transition-transform duration-300"
              style={{
                filter:
                  "drop-shadow(0px 25px 35px rgba(26, 26, 26, 0.25)) drop-shadow(0px 10px 15px rgba(69, 149, 194, 0.15))",
              }}
            />
          </div>

          {/* Realistic Dynamic Floor Ambient Shadow Ellipse */}
          <div
            ref={shadowRef}
            className="w-3/4 sm:w-4/5 h-8 sm:h-10 bg-neutral-dark/25 rounded-[100%] filter blur-lg pointer-events-none -mt-2"
          />
        </div>
      </div>
    </section>
  );
}
