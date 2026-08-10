import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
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
      <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      {process.env.NODE_ENV === "development" && <Agentation />}
    </html>
  );
}
