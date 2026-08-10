"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ParallaxSectionItem {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  imageUrl: string;
  reverse?: boolean;
}

const defaultSections: ParallaxSectionItem[] = [
  {
    id: 1,
    title: "Anatomical Cervical Contour",
    subtitle: "Precision Neck & Spine Alignment",
    description:
      "Engineered with slow-rebound memory foam that molds to your unique neck curve. Distributes pressure evenly to eliminate morning stiffness and promote deep, restful sleep.",
    imageUrl:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=1200&auto=format&fit=crop",
    reverse: false,
  },
  {
    id: 2,
    title: "100% Waterproof Barrier",
    subtitle: "Breathable Terry Cotton Cover",
    description:
      "Advanced TPU membrane blocks liquid spills, sweat, and allergens without sacrificing breathability. Keeps your mattress pristine while remaining soft and silent under sheets.",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
    reverse: true,
  },
  {
    id: 3,
    title: "Ergonomic Travel & Posture",
    subtitle: "Comfort On-The-Go & WFH",
    description:
      "From 14-hour flights to long office workdays, our travel neck pillows and coccyx cushions relieve tailbone pressure and protect your posture wherever you rest.",
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
    reverse: false,
  },
];

interface ParallaxFeatureSectionProps {
  title?: string;
  subtitle?: string;
  sections?: ParallaxSectionItem[];
  className?: string;
}

function FeatureRow({
  section,
  index,
}: {
  section: ParallaxSectionItem;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "center center"],
  });

  const opacityContent = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const clipProgress = useTransform(
    scrollYProgress,
    [0, 0.5],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );
  const translateContent = useTransform(scrollYProgress, [0, 0.8], [-30, 0]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 py-8 md:py-12 px-6 max-w-6xl mx-auto",
        section.reverse ? "md:flex-row-reverse" : ""
      )}
    >
      <motion.div
        style={{ y: translateContent }}
        className="w-full md:w-1/2 space-y-4 text-left"
      >
        {section.subtitle && (
          <span className="text-xs uppercase tracking-widest font-sans font-bold text-accent bg-accent/10 px-3 py-1 rounded-full">
            {section.subtitle}
          </span>
        )}
        <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight leading-tight">
          {section.title}
        </h3>
        <motion.p
          style={{ y: translateContent }}
          className="font-sans text-sm sm:text-base text-neutral-dark/70 leading-relaxed max-w-md pt-2"
        >
          {section.description}
        </motion.p>
      </motion.div>

      <motion.div
        style={{
          opacity: opacityContent,
          clipPath: clipProgress,
        }}
        className="relative w-full md:w-1/2 flex items-center justify-center"
      >
        <div className="relative w-full max-w-md aspect-4/3 rounded-3xl overflow-hidden shadow-2xl border border-neutral-dark/10 bg-neutral-100 group">
          <img
            src={section.imageUrl}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt={section.title}
          />
        </div>
      </motion.div>
    </div>
  );
}

export const Component = ({
  title = "FEATURED SLEEP INNOVATIONS",
  subtitle = "SCROLL TO EXPLORE",
  sections = defaultSections,
  className,
}: ParallaxFeatureSectionProps) => {
  return (
    <div className={cn("w-full overflow-hidden py-8 bg-neutral-50/50 border-y border-neutral-200/60", className)}>
      {/* Intro Banner */}
      <div className="py-8 md:py-12 w-full flex flex-col items-center justify-center text-center px-6">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary mb-3">
          Luxury Posture Engineering
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl max-w-3xl font-extrabold text-neutral-dark tracking-tight leading-tight">
          {title}
        </h2>
        <p className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest font-sans font-bold text-neutral-dark/60 bg-white border border-neutral-200 px-4 py-2 rounded-full shadow-xs">
          {subtitle} <ArrowDown size={14} className="animate-bounce" />
        </p>
      </div>

      {/* Feature Rows */}
      <div className="flex flex-col">
        {sections.map((section, index) => (
          <FeatureRow key={section.id} section={section} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Component;
