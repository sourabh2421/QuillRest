"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sections = containerRef.current?.querySelectorAll(".about-section");
      if (!sections || sections.length === 0) return;

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-24">
      {/* Intro Brand Story Section */}
      <section className="about-section text-center space-y-6">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Our Brand Story
        </span>
        <h1 className="font-serif text-4xl md:text-6xl font-extrabold text-neutral-dark tracking-tight leading-tight">
          Crafting Sleep, Redefining Rest.
        </h1>
        <div className="w-16 h-[1px] bg-neutral-dark/20 mx-auto" />
        <p className="font-sans text-base md:text-lg text-neutral-dark/70 leading-relaxed max-w-2xl mx-auto">
          At Quill Rest, we believe that quality sleep isn’t a luxury—it’s the cornerstone of a healthy, productive life. Sourced directly from premier manufacturer lines like Happinzo and Molshree Traders, we bring orthopedic precision and tactile elegance to sleep accessories.
        </p>
      </section>

      {/* Material Story: Memory Foam */}
      <section className="about-section grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-8 border-t border-neutral-dark/10">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
            The Foam Quality
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-neutral-dark tracking-tight">
            High Density Ergonomic Memory Foam
          </h2>
          <p className="font-sans text-sm text-neutral-dark/70 leading-relaxed">
            Our pillows and cushions are manufactured with high-density, open-cell memory foam. It dynamically responds to your body heat and weight, contouring to your unique shape.
          </p>
          <p className="font-sans text-sm text-neutral-dark/70 leading-relaxed">
            Whether it is our contoured cervical neck support or the U-shape traveling neck rolls, every curve is medically validated to maintain posture, improve circulation, and reduce muscle fatigue.
          </p>
        </div>
        <div className="relative overflow-hidden border border-neutral-dark/10 shadow-md group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-memory-foam.jpg"
            alt="High Density Open Cell Memory Foam Texture with Hand Impression"
            className="w-full h-72 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute bottom-0 inset-x-0 bg-neutral-dark/60 backdrop-blur-xs p-3 text-center">
            <span className="font-serif italic text-xs text-white">
              Zero-Pressure Open-Cell Memory Foam
            </span>
          </div>
        </div>
      </section>

      {/* Material Story: Terry Cotton */}
      <section className="about-section grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-8 border-t border-neutral-dark/10 md:grid-flow-row-dense">
        <div className="relative overflow-hidden border border-neutral-dark/10 shadow-md group md:col-start-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-terry-cotton.jpg"
            alt="Terry Cotton Fabric Layer with Waterproof TPU Lining"
            className="w-full h-72 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute bottom-0 inset-x-0 bg-neutral-dark/60 backdrop-blur-xs p-3 text-center">
            <span className="font-serif italic text-xs text-white">
              Absorbent Terry Surface with Breathable TPU Barrier
            </span>
          </div>
        </div>
        <div className="space-y-4 md:col-start-2">
          <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
            The Fabric Cover
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-neutral-dark tracking-tight">
            Absorbent & Hygienic Terry Shield
          </h2>
          <p className="font-sans text-sm text-neutral-dark/70 leading-relaxed">
            For mattress protection, we employ soft, high-loop terry cotton covers. Terry fabric absorbs sweat and skin oils naturally, keeping your sleeping surface cool.
          </p>
          <p className="font-sans text-sm text-neutral-dark/70 leading-relaxed">
            Below the cotton lies an ultra-thin TPU layer that is completely waterproof yet highly breathable. It stops liquids, dust mites, and bacteria from entering your mattress, extending its life indefinitely.
          </p>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="about-section text-center space-y-6 pt-8 border-t border-neutral-dark/10">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Our Standard
        </span>
        <h2 className="font-serif text-3xl font-extrabold text-neutral-dark tracking-tight">
          Manufactured with Precision
        </h2>
        <p className="font-sans text-sm text-neutral-dark/70 max-w-xl mx-auto leading-relaxed">
          From children&apos;s soft pillows to orthopedic donut rings and heavy-duty comforters, our catalog is made in state-of-the-art facilities complying with ISO density metrics, ensuring they do not sag over time.
        </p>
        <div className="pt-4">
          <p className="font-sans text-xs uppercase tracking-widest font-bold text-neutral-dark">
            Experience Rest Redefined with Quill Rest.
          </p>
        </div>
      </section>
    </div>
  );
}
