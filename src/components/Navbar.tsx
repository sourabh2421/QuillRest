"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import WhatsAppCTA from "./WhatsAppCTA";
import CartIcon from "./CartIcon";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement>(null);
  const logoTextRef = useRef<HTMLSpanElement>(null);
  const logoSubtitleRef = useRef<HTMLSpanElement>(null);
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
        className={`fixed top-0 left-0 right-0 px-5 md:px-12 bg-white/90 border-b border-neutral-dark/5 backdrop-blur-md flex items-center justify-between z-50 transition-all duration-300 ease-in-out ${
          isScrolled 
            ? "py-2 !bg-white/70 shadow-lg" 
            : "py-5"
        }`}
      >
        {/* Brand Logo */}
        <Link href="/" className="group flex flex-col justify-start">
          <span 
            ref={logoTextRef}
            className={`logo-text font-serif font-extrabold tracking-tight text-neutral-dark transition-all duration-300 ease-in-out ${
              isScrolled ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
            }`}
          >
            Quill Rest
          </span>
          <span 
            ref={logoSubtitleRef}
            className={`logo-subtitle text-[10px] tracking-widest uppercase font-sans text-primary group-hover:text-accent transition-all duration-300 ease-in-out ${
              isScrolled ? "opacity-0 h-0 -mt-0" : "opacity-100 -mt-1"
            }`}
          >
            Comfort & Sleep
          </span>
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

        {/* Right Actions: Cart Icon & WhatsApp Button */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <CartIcon />

          <div className="hidden md:block">
            <WhatsAppCTA message="Hello Quill Rest! I'm interested in viewing your catalog products." variant="accent">
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.379 2.01 13.91 1.02 11.997 1.02c-5.44 0-9.866 4.372-9.87 9.802 0 1.714.475 3.393 1.374 4.877L2.5 21.047l5.147-1.332-.001-.561zM17.86 14.59c-.272-.136-1.61-.795-1.86-.886-.25-.091-.432-.136-.613.136-.182.273-.705.886-.864 1.068-.159.182-.318.205-.59.069-.272-.136-1.15-.424-2.19-1.353-.809-.721-1.355-1.612-1.514-1.885-.159-.272-.017-.42.119-.556.123-.122.272-.318.409-.477.136-.159.182-.272.272-.454.091-.181.045-.341-.022-.477-.068-.136-.613-1.477-.84-2.023-.222-.534-.486-.46-.665-.469-.17-.008-.364-.01-.557-.01-.193 0-.507.072-.772.36-.266.289-1.015.992-1.015 2.419 0 1.427 1.038 2.806 1.182 3.001.144.195 2.043 3.12 4.95 4.377.692.299 1.232.478 1.652.612.695.221 1.328.19 1.829.115.557-.083 1.61-.659 1.838-1.265.227-.606.227-1.127.159-1.237-.068-.11-.25-.182-.522-.318z" />
              </svg>
              Enquire Now
            </WhatsAppCTA>
          </div>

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
          <WhatsAppCTA
            message="Hello Quill Rest! I'm interested in viewing your catalog products."
            className="w-full text-center py-3.5"
            variant="accent"
          >
            Enquire via WhatsApp
          </WhatsAppCTA>
        </div>
      </aside>

      {/* Global Slide-in Cart Drawer */}
      <CartDrawer />
    </div>
  );
}
