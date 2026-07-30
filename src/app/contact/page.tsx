import React from "react";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | Quill Rest",
  description: "Get in touch with Quill Rest. Send us an inquiry or reach out directly via phone or email.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 space-y-12">
      {/* Page Header */}
      <div className="space-y-4 max-w-xl">
        <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
          Get In Touch
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          Contact Quill Rest
        </h1>
        <p className="font-sans text-sm md:text-base text-neutral-dark/70 leading-relaxed">
          Have questions about sizing, materials, bulk orders, or shipping? Contact us below or reach out to our team directly.
        </p>
        <div className="w-16 h-[1.5px] bg-primary mt-4" />
      </div>

      {/* Split Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Contacts */}
        <div className="space-y-10">
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-neutral-dark">
              Contact Details
            </h2>
            <div className="w-10 h-[1px] bg-neutral-dark/20" />
          </div>

          <div className="space-y-8 font-sans text-sm">

            {/* Phone Block */}
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1.3 1.3 0 01-.321.988l-1.305 1.305a12.02 12.02 0 005.346 5.346l1.305-1.305a1.3 1.3 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-neutral-dark uppercase tracking-wider text-xs">Call Us</h4>
                <p className="text-neutral-dark/70 text-sm">Mon - Sat, 9:00 AM - 6:00 PM IST</p>
                <a href="tel:+919876543210" className="inline-block text-neutral-dark font-semibold hover:text-primary transition-colors">
                  +91 98765 43210
                </a>
              </div>
            </div>

            {/* Email Block */}
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-neutral-dark uppercase tracking-wider text-xs">Email Queries</h4>
                <p className="text-neutral-dark/70 text-sm">We respond to email inquiries within 24 hours.</p>
                <a href="mailto:hello@quillrest.com" className="inline-block text-neutral-dark font-semibold hover:text-primary transition-colors">
                  hello@quillrest.com
                </a>
              </div>
            </div>

            {/* Address Block */}
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-neutral-dark uppercase tracking-wider text-xs">Corporate Office</h4>
                <p className="text-neutral-dark/70 leading-relaxed text-sm max-w-xs">
                  123 Comfort Lane, Industrial Area, Sector 5, New Delhi, India 110001
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
