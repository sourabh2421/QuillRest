import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";

export default function NewProductPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="border-b border-[#1a1a2e] bg-[#0d0d1a] px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link
            href="/admin/dashboard"
            className="p-2 rounded-lg text-[#8888aa] hover:text-white hover:bg-[#2a2a40] transition-all"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </Link>
          <div>
            <h1 className="text-white font-bold text-base">Add New Product</h1>
            <p className="text-[#4a4a6a] text-xs">Fill in all required fields and upload at least one image</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <ProductForm mode="new" />
      </main>
    </div>
  );
}
