import React from "react";
import Link from "next/link";
import WhatsAppCTA from "./WhatsAppCTA";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-light border-t border-neutral-dark/10 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <Link href="/" className="inline-block">
            <span className="font-serif text-3xl font-extrabold tracking-tight text-neutral-dark">
              Quill Rest
            </span>
          </Link>
          <p className="font-sans text-sm text-neutral-dark/70 max-w-sm leading-relaxed">
            Crafting premium memory foam and terry cotton sleep products. Designed to redefine comfort, support your posture, and help you experience true luxury.
          </p>
          <div className="pt-2">
            <WhatsAppCTA message="Hello Quill Rest! I would like to enquire about your products." variant="outline">
              Chat on WhatsApp
            </WhatsAppCTA>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="font-sans text-xs uppercase tracking-widest font-bold text-neutral-dark">
            Shop Collections
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/shop" className="font-sans text-sm text-neutral-dark/70 hover:text-primary transition-colors duration-200">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/shop/mattress-protectors" className="font-sans text-sm text-neutral-dark/70 hover:text-primary transition-colors duration-200">
                Mattress Protectors
              </Link>
            </li>
            <li>
              <Link href="/shop/memory-foam-pillows" className="font-sans text-sm text-neutral-dark/70 hover:text-primary transition-colors duration-200">
                Memory Foam Pillows
              </Link>
            </li>
            <li>
              <Link href="/shop/car-headrest-backrest" className="font-sans text-sm text-neutral-dark/70 hover:text-primary transition-colors duration-200">
                Car Headrests & Backrests
              </Link>
            </li>
            <li>
              <Link href="/shop/orthopedic-cushions" className="font-sans text-sm text-neutral-dark/70 hover:text-primary transition-colors duration-200">
                Orthopedic Cushions
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact/Address Column */}
        <div className="space-y-4">
          <h4 className="font-sans text-xs uppercase tracking-widest font-bold text-neutral-dark">
            Get In Touch
          </h4>
          <ul className="space-y-3 font-sans text-sm text-neutral-dark/70">
            <li className="flex items-start">
              <span className="font-bold text-neutral-dark mr-1">Phone:</span>
              <a href="tel:+919876543210" className="hover:text-primary transition-colors">+91 98765 43210</a>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-neutral-dark mr-1">Email:</span>
              <a href="mailto:hello@quillrest.com" className="hover:text-primary transition-colors">hello@quillrest.com</a>
            </li>
            <li className="flex items-start leading-relaxed">
              <span className="font-bold text-neutral-dark mr-1">Store:</span>
              <span>123 Comfort Lane, Industrial Area, Sector 5, New Delhi, India 110001</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-neutral-dark/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between font-sans text-xs text-neutral-dark/50 space-y-4 md:space-y-0">
        <p>© {currentYear} Quill Rest. All rights reserved.</p>
        <div className="flex space-x-6">
          <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
          <span>Powered by Happinzo Line</span>
        </div>
      </div>
    </footer>
  );
}
