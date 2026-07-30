import React from "react";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | Quill Rest",
  description: "Get in touch with Quill Rest. Send us an inquiry or reach out directly via phone, email, or WhatsApp.",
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
          Have questions about sizing, materials, bulk orders, or shipping? Contact us below or send a message on WhatsApp.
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
            {/* WhatsApp Block */}
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent/15 text-neutral-dark flex items-center justify-center pt-0.5 shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.379 2.01 13.91 1.02 11.997 1.02c-5.44 0-9.866 4.372-9.87 9.802 0 1.714.475 3.393 1.374 4.877L2.5 21.047l5.147-1.332-.001-.561zM17.86 14.59c-.272-.136-1.61-.795-1.86-.886-.25-.091-.432-.136-.613.136-.182.273-.705.886-.864 1.068-.159.182-.318.205-.59.069-.272-.136-1.15-.424-2.19-1.353-.809-.721-1.355-1.612-1.514-1.885-.159-.272-.017-.42.119-.556.123-.122.272-.318.409-.477.136-.159.182-.272.272-.454.091-.181.045-.341-.022-.477-.068-.136-.613-1.477-.84-2.023-.222-.534-.486-.46-.665-.469-.17-.008-.364-.01-.557-.01-.193 0-.507.072-.772.36-.266.289-1.015.992-1.015 2.419 0 1.427 1.038 2.806 1.182 3.001.144.195 2.043 3.12 4.95 4.377.692.299 1.232.478 1.652.612.695.221 1.328.19 1.829.115.557-.083 1.61-.659 1.838-1.265.227-.606.227-1.127.159-1.237-.068-.11-.25-.182-.522-.318z" />
                </svg>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-neutral-dark uppercase tracking-wider text-xs">WhatsApp Support</h4>
                <p className="text-neutral-dark/70 text-sm">Send a direct message for rapid response.</p>
                <a
                  href="https://wa.me/919876543210?text=Hello%20Quill%20Rest!%20I%20have%20an%20inquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-primary hover:text-primary/80 font-bold hover:underline pt-1"
                >
                  +91 98765 43210
                </a>
              </div>
            </div>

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
