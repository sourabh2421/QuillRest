"use client";

import React from "react";

interface WhatsAppCTAProps {
  message: string;
  className?: string;
  variant?: "primary" | "accent" | "outline";
  children: React.ReactNode;
}

export default function WhatsAppCTA({
  message,
  className = "",
  variant = "accent",
  children,
}: WhatsAppCTAProps) {
  // Set NEXT_PUBLIC_WHATSAPP_NUMBER (country code + number, digits only)
  // in the deploy environment. The fallback below is a PLACEHOLDER and
  // must be replaced with the real business number before launch.
  const phoneNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    "919876543210";
  const encodedText = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  const baseStyle =
    "inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider text-xs transition-all duration-300 rounded-none px-6 py-3 cursor-pointer select-none";

  const variantStyles = {
    primary: "bg-primary text-white hover:bg-[#387fa7] active:scale-98",
    accent: "bg-accent text-neutral-dark hover:bg-[#e6b420] active:scale-98",
    outline:
      "border border-primary text-primary bg-transparent hover:bg-primary hover:text-white active:scale-98",
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyle} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
