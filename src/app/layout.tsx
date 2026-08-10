import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialFAB from "@/components/SocialFAB";
import { Agentation } from "agentation";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quill Rest | Premium Memory Foam & Comfort Sleep Products",
  description:
    "Experience sleep luxury with Quill Rest. Browse our orthopedic memory foam cushions, pillows, travel neck pillows, and waterproof mattress protectors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pt-20 md:pt-24 bg-white text-neutral-dark selection:bg-accent/30">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
        <SocialFAB />
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
