"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import { testimonials } from "@/lib/testimonials";

export default function TestimonialsMarquee() {
  const outerContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  // Double the dataset array for seamless infinite looping
  const doubledTestimonials = [...testimonials, ...testimonials];

  useGSAP(
    () => {
      if (trackRef.current) {
        tweenRef.current = gsap.to(trackRef.current, {
          xPercent: -50,
          ease: "none",
          duration: 35,
          repeat: -1,
        });
      }
    },
    { scope: outerContainerRef }
  );

  const handleMouseEnter = () => {
    tweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    tweenRef.current?.play();
  };

  return (
    <section className="testimonials-section max-w-7xl mx-auto px-5 md:px-12 space-y-8 overflow-hidden">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Customer Voice
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          What Our Customers Say
        </h2>
        <p className="font-sans text-xs sm:text-sm text-neutral-dark/60 max-w-md mx-auto">
          Real comfort, real feedback from thousands of peaceful sleepers.
        </p>
        <div className="w-12 h-1 bg-accent mx-auto mt-3" />
      </div>

      {/* Marquee Track Wrapper */}
      <div
        ref={outerContainerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full overflow-hidden py-4 cursor-grab active:cursor-grabbing"
      >
        {/* Soft edge gradient fades for luxury depth */}
        <div className="absolute top-0 left-0 bottom-0 w-12 sm:w-24 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-12 sm:w-24 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* GSAP Animated Flex Track */}
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-6 w-max"
        >
          {doubledTestimonials.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-[290px] sm:w-[340px] shrink-0 bg-white border border-neutral-dark/10 p-6 rounded-2xl shadow-2xs hover:shadow-md transition-shadow duration-300 flex flex-col justify-between space-y-4 select-none"
            >
              {/* Star Ratings */}
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`text-sm ${
                      i < item.rating ? "text-accent font-bold" : "text-neutral-dark/20"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quote Text */}
              <p className="font-sans text-xs sm:text-sm text-neutral-dark/80 italic leading-relaxed line-clamp-3">
                “{item.quote}”
              </p>

              {/* Author Footer */}
              <div className="flex items-center space-x-3 pt-3 border-t border-neutral-dark/5">
                <div
                  className={`w-9 h-9 rounded-full ${item.avatarBg} flex items-center justify-center font-sans font-extrabold text-xs shrink-0 shadow-2xs`}
                >
                  {item.initials}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs sm:text-sm text-neutral-dark">
                    {item.name}
                  </h4>
                  <p className="font-sans text-[11px] text-neutral-dark/50 font-medium">
                    {item.locationProduct}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
