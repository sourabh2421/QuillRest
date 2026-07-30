"use client";

import React from "react";
import Image from "next/image";

interface HeroCollageProps {
  onImageLoad: (id: number) => void;
}

export interface ResponsiveCollageItem {
  id: number;
  src: string;
  alt: string;
  priority: boolean;
  className: string;
}

export const responsiveCollageItems: ResponsiveCollageItem[] = [
  {
    id: 1, // Eye mask (anchor)
    src: "/images/hero/item-2.png",
    alt: "Contour Eye Mask",
    priority: false,
    className: "collage-item-1 top-[35%] left-[8%] w-[55%] h-[55%] md:top-[45%] md:left-[25%] md:w-[75%] md:h-[75%] z-30",
  },
  {
    id: 2, // Memory foam pillow (anchor)
    src: "/images/hero/item-1.png",
    alt: "Ergonomic Memory Foam Pillow",
    priority: true,
    className: "collage-item-2 top-[20%] left-[30%] w-[55%] h-[55%] md:top-[22%] md:left-[45%] md:w-[80%] md:h-[80%] z-25",
  },
  {
    id: 3, // Bed protector (supporting)
    src: "/images/hero/item-3.png",
    alt: "Waterproof Bed Protector",
    priority: false,
    className: "collage-item-3 top-[0%] left-[52%] w-[42%] h-[42%] md:top-[2%] md:left-[74%] md:w-[65%] md:h-[65%] z-20",
  },
  {
    id: 4, // Travel collar (supporting)
    src: "/images/hero/item-4.png",
    alt: "Therapeutic Travel Collar",
    priority: false,
    className: "collage-item-4 top-[28%] left-[2%] w-[38%] h-[38%] md:top-[30%] md:left-[10%] md:w-[55%] md:h-[55%] z-15",
  },
  {
    id: 5, // Rolled blanket (supporting)
    src: "/images/hero/item-5.png",
    alt: "Orthopedic Lumbar Support",
    priority: false,
    className: "collage-item-5 top-[2%] left-[10%] w-[44%] h-[44%] md:top-[1%] md:left-[20%] md:w-[65%] md:h-[65%] z-10",
  },
  {
    id: 6, // Seat cushion cylinder (supporting)
    src: "/images/hero/item-6.png",
    alt: "Premium Seat Cushion",
    priority: false,
    className: "collage-item-6 top-[44%] left-[48%] w-[45%] h-[45%] md:top-[45%] md:left-[70%] md:w-[75%] md:h-[75%] z-5",
  },
];

export default function HeroCollage({ onImageLoad }: HeroCollageProps) {
  return (
    <div className="relative w-full h-[320px] sm:h-[420px] md:h-[550px] lg:h-[600px] overflow-visible max-w-sm sm:max-w-md md:max-w-xl mx-auto lg:mx-0">
      {responsiveCollageItems.map((item) => (
        <div
          key={item.id}
          className={`absolute opacity-0 select-none pointer-events-none transition-shadow duration-300 ${item.className}`}
          style={{
            filter: "drop-shadow(0px 12px 18px rgba(26, 26, 26, 0.15)) drop-shadow(0px 4px 8px rgba(69, 149, 194, 0.05))",
          }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={item.priority}
            className="object-contain"
            onLoad={() => onImageLoad(item.id)}
          />
        </div>
      ))}
    </div>
  );
}
