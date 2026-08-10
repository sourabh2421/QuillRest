"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CartIcon from "./CartIcon";
import CartDrawer from "./CartDrawer";
import {
  Navbar as ResizableNavbarContainer,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
  NavbarButton,
} from "@/components/ui/resizable-navbar";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "Shop", link: "/shop" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <>
      <ResizableNavbarContainer className="fixed top-0 inset-x-0 z-50">
        {/* Desktop Navigation */}
        <NavBody className="bg-white/90 border-neutral-200/80 shadow-md">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 py-1 pr-4 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png"
              alt="Quill Rest Logo"
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* Nav Items */}
          <NavItems items={navLinks} />

          {/* Right Actions */}
          <div className="flex items-center space-x-3 pl-4 shrink-0">
            <CartIcon />
            <NavbarButton href="/shop" variant="gradient" className="hidden sm:inline-flex">
              Shop Now
            </NavbarButton>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav className="bg-white/90 border-neutral-200/80 shadow-md">
          <MobileNavHeader>
            <Link href="/" className="flex items-center space-x-2 py-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.png"
                alt="Quill Rest Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <div className="flex items-center space-x-3">
              <CartIcon />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </div>
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navLinks.map((item, idx) => (
              <Link
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`w-full py-2 font-sans text-sm font-bold uppercase tracking-wider transition-colors ${
                  pathname === item.link
                    ? "text-accent font-extrabold"
                    : "text-neutral-700 hover:text-neutral-900"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex w-full flex-col gap-3 pt-4 border-t border-neutral-200">
              <NavbarButton
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                variant="gradient"
                className="w-full text-center"
              >
                Shop All Products
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </ResizableNavbarContainer>

      {/* Global Slide-in Cart Drawer */}
      <CartDrawer />
    </>
  );
}
