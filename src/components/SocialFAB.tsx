"use client";

import React, { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

interface SocialLink {
  id: string;
  label: string;
  href: string;
  ariaLabel: string;
  colorClass: string;
  icon: React.ReactNode;
}

const socialLinks: SocialLink[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/919876543210",
    ariaLabel: "Chat on WhatsApp",
    colorClass: "hover:text-emerald-600 hover:border-emerald-200",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793 0-.853.448-1.273.607-1.446.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.043.101-.116.433-.506.549-.679.116-.173.231-.144.39-.086.159.058 1.011.477 1.184.563.173.087.289.13.332.202.043.073.043.419-.101.824z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/quillrest",
    ariaLabel: "Follow on Instagram",
    colorClass: "hover:text-pink-600 hover:border-pink-200",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://facebook.com/quillrest",
    ariaLabel: "Visit Facebook page",
    colorClass: "hover:text-blue-600 hover:border-blue-200",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email Us",
    href: "mailto:support@quillrest.com",
    ariaLabel: "Send us an email",
    colorClass: "hover:text-primary hover:border-primary/30",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function SocialFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const fabContainerRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  // Toggle open / collapse state
  const toggleOpen = () => setIsOpen((prev) => !prev);

  // Handle click outside to collapse menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        isOpen &&
        fabContainerRef.current &&
        !fabContainerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  // GSAP animation for expanding/collapsing stack
  useGSAP(
    () => {
      if (!stackRef.current || !iconRef.current) return;

      const items = stackRef.current.querySelectorAll(".social-sub-item");

      if (isOpen) {
        // Rotate main FAB icon
        gsap.to(iconRef.current, {
          rotate: 45,
          duration: 0.3,
          ease: "power2.out",
        });

        // Springy pop animation for social icon stack
        gsap.fromTo(
          items,
          { y: 20, opacity: 0, scale: 0.8 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: 0.05,
            ease: "back.out(1.4)",
            display: "flex",
          }
        );
      } else {
        // Rotate icon back
        gsap.to(iconRef.current, {
          rotate: 0,
          duration: 0.3,
          ease: "power2.out",
        });

        // Reverse tuck back
        gsap.to(items, {
          y: 15,
          opacity: 0,
          scale: 0.8,
          duration: 0.2,
          stagger: -0.04,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(items, { display: "none" });
          },
        });
      }
    },
    { dependencies: [isOpen], scope: fabContainerRef }
  );

  return (
    <div
      ref={fabContainerRef}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end pointer-events-auto"
    >
      {/* Sub-item Social Stack */}
      <div
        ref={stackRef}
        className="flex flex-col items-end space-y-3 mb-3"
      >
        {socialLinks.map((item) => (
          <div
            key={item.id}
            className="social-sub-item hidden items-center space-x-2 group"
          >
            {/* Desktop Tooltip Label */}
            <span className="hidden md:inline-block font-sans text-[11px] font-semibold tracking-wide bg-neutral-dark text-white px-2.5 py-1 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none select-none">
              {item.label}
            </span>

            {/* Sub-icon button */}
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              className={`w-10 h-10 md:w-11 md:h-11 rounded-full bg-white border border-neutral-dark/10 shadow-md text-neutral-dark ${item.colorClass} flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95`}
            >
              {item.icon}
            </a>
          </div>
        ))}
      </div>

      {/* Main FAB Trigger Button */}
      <div className="relative">
        {/* Subtle Pulse/Glow Ring */}
        <span className="absolute inset-0 rounded-full bg-accent/50 animate-ping pointer-events-none -z-1 opacity-75" />

        <button
          onClick={toggleOpen}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close social links" : "Open social links"}
          className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-accent text-neutral-dark shadow-lg hover:shadow-xl hover:bg-[#e6b420] transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95 z-10"
        >
          {/* Main FAB Icon (Plus / Share cross) */}
          <svg
            ref={iconRef}
            className="w-6 h-6 transform transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M12 6v12m6-6H6"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
