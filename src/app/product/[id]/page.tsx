import React from "react";
import { getProductByIdFromDB } from "@/lib/db-products";
import ProductDetailClient from "@/components/ProductDetailClient";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export const dynamic = "force-dynamic";
export const revalidate = 0; // Dynamic route from database

// Dynamic metadata based on product
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductByIdFromDB(id);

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
  const { id } = await params;
  const product = await getProductByIdFromDB(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
