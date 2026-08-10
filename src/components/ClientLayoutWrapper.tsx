"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialFAB from "@/components/SocialFAB";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return (
      <body className="min-h-screen bg-[#09090b] text-slate-100 antialiased m-0 p-0 overflow-x-hidden">
        {children}
      </body>
    );
  }

  return (
    <body className="min-h-full flex flex-col pt-20 md:pt-24 bg-white text-neutral-dark selection:bg-accent/30 antialiased">
      <Navbar />
      <main className="flex-grow flex flex-col">{children}</main>
      <Footer />
      <SocialFAB />
    </body>
  );
}
