"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CartIcon from "./CartIcon";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === "/shop") {
      return pathname.startsWith("/shop") || pathname.startsWith("/product");
    }
    return pathname === path;
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div ref={containerRef} className="relative z-50">
      <header
        ref={navbarRef}
        className={`fixed top-0 left-0 right-0 px-5 md:px-12 backdrop-blur-md flex items-center justify-between z-50 transition-all duration-300 ease-in-out ${
          isScrolled 
            ? "py-2 bg-white/0 border-b border-transparent shadow-none" 
            : "py-5 bg-white/95 border-b border-neutral-dark/5 shadow-xs"
        }`}
      >
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center justify-start py-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="Quill+Rest Logo"
            className={`transition-all duration-300 ease-in-out object-contain ${
              isScrolled ? "h-8 md:h-10" : "h-10 md:h-12"
            }`}
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-sans text-xs uppercase tracking-wider font-semibold transition-colors duration-300 relative py-1 group ${
                isActive(link.href)
                  ? "text-primary"
                  : "text-neutral-dark hover:text-primary"
              }`}
            >
              {link.label}
              <span
                className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-primary origin-left transition-transform duration-300 ${
                  isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Right Actions: Cart Icon */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <CartIcon />

          {/* Mobile menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-neutral-dark hover:text-primary focus:outline-hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`h-[2px] w-full bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-[9px]" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[2px] w-full bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[9px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Backdrop Overlay */}
      <div
        className={`fixed inset-0 bg-neutral-dark/50 backdrop-blur-xs transition-opacity duration-300 md:hidden z-60 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Navigation Drawer */}
      <aside
        className={`fixed top-0 bottom-0 right-0 w-4/5 max-w-xs bg-white border-l border-neutral-dark/10 p-6 shadow-2xl transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-between z-70 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-neutral-dark/10 pb-4">
            <span className="font-serif font-bold text-xl text-neutral-dark">
              Menu
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-neutral-dark/60 hover:text-neutral-dark cursor-pointer"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-sans text-base uppercase tracking-wider font-bold transition-colors duration-200 ${
                  isActive(link.href) ? "text-primary" : "text-neutral-dark hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto pt-6 border-t border-neutral-dark/10">
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center font-sans text-xs uppercase tracking-widest font-bold bg-accent text-neutral-dark hover:bg-[#e6b420] transition-all py-3.5 shadow-sm text-center"
          >
            Contact Us
          </Link>
        </div>
      </aside>

      {/* Global Slide-in Cart Drawer */}
      <CartDrawer />
    </div>
  );
}
