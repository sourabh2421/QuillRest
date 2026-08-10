"use client";

import React from "react";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";

const quillRestTestimonials = [
  {
    quote:
      "The Contour Memory Foam Pillow completely resolved my morning neck stiffness. The cervical alignment is unbeatable and gives me deep, uninterrupted sleep every single night.",
    name: "Rohan Sharma",
    designation: "Verified Buyer · Cervical Pillow (Delhi)",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
  },
  {
    quote:
      "Spilled tea on the mattress cover and it didn't seep through at all! Completely 100% waterproof, breathable, and feels ultra-soft under our cotton sheets.",
    name: "Priya Verma",
    designation: "Verified Buyer · Mattress Protector (Mumbai)",
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop",
  },
  {
    quote:
      "Took the U-Shape Travel Pillow on a 14-hour long haul flight. Zero neck pain or stiffness for the first time ever! Ergonomic support that actually stays in place.",
    name: "Ananya Iyer",
    designation: "Verified Buyer · Travel Neck Pillow (Bengaluru)",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop",
  },
  {
    quote:
      "Transformed my work-from-home setup completely. Sitting for 8+ hours without any tailbone pressure or lower back fatigue. Truly a posture lifesaver!",
    name: "Siddharth Rao",
    designation: "Verified Buyer · Coccyx Cushion (Chennai)",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    quote:
      "Eases my commuter fatigue during daily city traffic. Super supportive memory foam density that retains its shape even after months of heavy use.",
    name: "Vikram Patel",
    designation: "Verified Buyer · Car Headrest (Pune)",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function TestimonialsMarquee() {
  return (
    <section className="testimonials-section max-w-7xl mx-auto px-5 md:px-12 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Customer Voice
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          Real Comfort, Real Sleep
        </h2>
        <p className="font-sans text-xs sm:text-sm text-neutral-dark/60 max-w-md mx-auto">
          Hear from thousands of sleepers who transformed their posture and sleep luxury with Quill Rest.
        </p>
        <div className="w-12 h-1 bg-accent mx-auto mt-3" />
      </div>

      {/* Circular Testimonials Showcase */}
      <div className="bg-neutral-50/70 border border-neutral-200/80 rounded-3xl p-4 sm:p-8 md:p-12 shadow-xs backdrop-blur-xs">
        <CircularTestimonials
          testimonials={quillRestTestimonials}
          autoplay={true}
          colors={{
            name: "#1C1917",
            designation: "#CA8A04",
            testimony: "#44403C",
            arrowBackground: "#1C1917",
            arrowForeground: "#FAFAF9",
            arrowHoverBackground: "#CA8A04",
          }}
          fontSizes={{
            name: "26px",
            designation: "14px",
            quote: "18px",
          }}
        />
      </div>
    </section>
  );
}
