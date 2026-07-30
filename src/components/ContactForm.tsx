"use client";

import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number (10-15 digits)";
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      console.log("Contact Form Submitted successfully:", formData);
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    }, 1200);
  };

  return (
    <div className="bg-neutral-light border border-neutral-dark/10 p-8 md:p-10">
      {submitted ? (
        <div className="text-center py-10 space-y-4">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="font-serif text-2xl font-bold text-neutral-dark">
            Thank you!
          </h3>
          <p className="font-sans text-sm text-neutral-dark/70 max-w-sm mx-auto leading-relaxed">
            Your inquiry has been received. We will review your details and get back to you shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider text-xs bg-primary text-white hover:bg-primary/90 transition-all px-6 py-2.5"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-neutral-dark">
              Send an Inquiry
            </h3>
            <p className="font-sans text-xs text-neutral-dark/60">
              Fill in your details below and we will contact you.
            </p>
          </div>

          <div className="space-y-4">
            {/* Name Field */}
            <div className="space-y-1">
              <label htmlFor="name" className="block font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none ${
                  errors.name ? "border-red-500" : "border-neutral-dark/10"
                }`}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-red-500 text-[11px] font-sans">{errors.name}</p>
              )}
            </div>

            {/* Phone Field */}
            <div className="space-y-1">
              <label htmlFor="phone" className="block font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none ${
                  errors.phone ? "border-red-500" : "border-neutral-dark/10"
                }`}
                placeholder="+91 98765 43210"
              />
              {errors.phone && (
                <p className="text-red-500 text-[11px] font-sans">{errors.phone}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-1">
              <label htmlFor="email" className="block font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
                Email Address <span className="text-neutral-dark/30">(Optional)</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none ${
                  errors.email ? "border-red-500" : "border-neutral-dark/10"
                }`}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-[11px] font-sans">{errors.email}</p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-1">
              <label htmlFor="message" className="block font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark">
                Message / Custom Inquiry <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className={`w-full bg-white border px-4 py-3 text-sm focus:outline-hidden focus:border-primary transition-all rounded-none resize-none ${
                  errors.message ? "border-red-500" : "border-neutral-dark/10"
                }`}
                placeholder="Please describe the products, sizes, and quantities you are looking for."
              />
              {errors.message && (
                <p className="text-red-500 text-[11px] font-sans">{errors.message}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider text-xs bg-neutral-dark text-white hover:bg-neutral-dark/95 transition-all duration-300 py-4 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
