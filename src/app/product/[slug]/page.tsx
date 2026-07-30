import React from "react";
import { products } from "@/lib/products";
import ProductDetailClient from "@/components/ProductDetailClient";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for build time static generation
export async function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }));
}

// Dynamic metadata based on product
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  
  if (!product) {
    return {
      title: "Product Not Found | Quill Rest",
    };
  }

  return {
    title: `${product.name} | Quill Rest`,
    description: product.description.substring(0, 160),
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
