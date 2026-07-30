import React from "react";
import { categories, products } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";
import { notFound } from "next/navigation";
import Link from "next/link";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

// Generate static params for categories at build time
export async function generateStaticParams() {
  return categories.map((c) => ({
    category: c.slug,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;

  const category = categories.find((c) => c.slug === categorySlug);
  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.categorySlug === categorySlug);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 space-y-12">
      {/* Breadcrumbs */}
      <nav className="font-sans text-xs uppercase tracking-wider text-neutral-dark/40 flex items-center space-x-2">
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-primary transition-colors">
          Shop
        </Link>
        <span>/</span>
        <span className="text-neutral-dark font-semibold">{category.name}</span>
      </nav>

      {/* Category Header */}
      <div className="space-y-4 max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-neutral-dark tracking-tight">
          {category.name}
        </h1>
        <p className="font-sans text-sm md:text-base text-neutral-dark/70 leading-relaxed">
          {category.description}
        </p>
        <div className="w-16 h-[1.5px] bg-primary mt-4" />
      </div>

      {/* Products List */}
      <div className="pt-6">
        <ProductGrid products={categoryProducts} />
      </div>
    </div>
  );
}
