"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { PRODUCT_CATEGORIES, CATEGORY_LABELS, ProductCategory } from "@/lib/productCategories";
import type { IProduct } from "@/lib/models/Product";

const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!;
const CLOUDINARY_UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!;

type ProductFormData = {
  name: string;
  category: ProductCategory | "";
  description: string;
  price: string;
  sizes: string;
  features: string;
  concerns: string;
  featured: boolean;
  bestseller: boolean;
  inStock: boolean;
  images: string[];
};

interface ProductFormProps {
  product?: IProduct;
  mode: "new" | "edit";
}

export default function ProductForm({ product, mode }: ProductFormProps) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<ProductFormData>({
    name: product?.name ?? "",
    category: (product?.category as ProductCategory) ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    sizes: product?.sizes?.join(", ") ?? "",
    features: product?.features?.join("\n") ?? "",
    concerns: product?.concerns?.join("\n") ?? "",
    featured: product?.featured ?? false,
    bestseller: product?.bestseller ?? false,
    inStock: product?.inStock ?? true,
    images: product?.images ?? [],
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const { name, value } = target;
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
          { method: "POST", body: formData }
        );

        if (!res.ok) throw new Error("Upload failed");
        const data = await res.json();
        return data.secure_url as string;
      });

      const urls = await Promise.all(uploadPromises);
      setForm((prev) => ({ ...prev, images: [...prev.images, ...urls] }));
    } catch {
      setError("Image upload failed. Check your Cloudinary preset settings.");
    } finally {
      setUploading(false);
      e.target.value = ""; // reset file input
    }
  }, []);

  const removeImage = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      price: Number(form.price),
      images: form.images,
      sizes: form.sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      features: form.features
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      concerns: form.concerns
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      featured: form.featured,
      bestseller: form.bestseller,
      inStock: form.inStock,
    };

    try {
      const url =
        mode === "edit" && product
          ? `/api/products/${(product._id as any).toString()}`
          : "/api/products";

      const res = await fetch(url, {
        method: mode === "edit" ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to save product");
      } else {
        router.push("/admin/dashboard");
        router.refresh();
      }
    } catch {
      setError("Network error — please try again");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 bg-[#0d0d1a] border border-[#2a2a40] rounded-xl text-white placeholder-[#4a4a6a] focus:outline-none focus:border-[#6c47ff] focus:ring-1 focus:ring-[#6c47ff] transition-colors text-sm";
  const labelClass = "block text-sm font-medium text-[#c0c0d8] mb-1.5";
  const sectionClass = "bg-[#13131f] border border-[#2a2a40] rounded-2xl p-6";



  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Basic Info */}
      <div className={sectionClass}>
        <h2 className="text-base font-semibold text-white mb-5">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="pf-name" className={labelClass}>Product Name *</label>
            <input id="pf-name" name="name" type="text" required value={form.name} onChange={handleInputChange} className={inputClass} placeholder="e.g. Premium Waterproof Protector" />
          </div>
          <div>
            <label htmlFor="pf-category" className={labelClass}>Category *</label>
            <select id="pf-category" name="category" required value={form.category} onChange={handleInputChange} className={inputClass}>
              <option value="">Select a category</option>
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{CATEGORY_LABELS[cat] ?? cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pf-price" className={labelClass}>Price (₹) *</label>
            <input id="pf-price" name="price" type="number" required min="0" step="1" value={form.price} onChange={handleInputChange} className={inputClass} placeholder="e.g. 1299" />
          </div>
          <div>
            <label htmlFor="pf-sizes" className={labelClass}>Available Sizes <span className="text-[#4a4a6a]">(comma-separated)</span></label>
            <input id="pf-sizes" name="sizes" type="text" value={form.sizes} onChange={handleInputChange} className={inputClass} placeholder="e.g. Single, Double, Queen, King" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="pf-description" className={labelClass}>Description *</label>
            <textarea id="pf-description" name="description" required rows={3} value={form.description} onChange={handleInputChange} className={`${inputClass} resize-none`} placeholder="Describe the product…" />
          </div>
        </div>
      </div>

      {/* Details */}
      <div className={sectionClass}>
        <h2 className="text-base font-semibold text-white mb-5">Product Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="pf-features" className={labelClass}>Features <span className="text-[#4a4a6a]">(one per line)</span></label>
            <textarea id="pf-features" name="features" rows={5} value={form.features} onChange={handleInputChange} className={`${inputClass} resize-none`} placeholder="Waterproof terry cotton&#10;Breathable fabric&#10;Machine washable" />
          </div>
          <div>
            <label htmlFor="pf-concerns" className={labelClass}>Solves Concerns <span className="text-[#4a4a6a]">(one per line)</span></label>
            <textarea id="pf-concerns" name="concerns" rows={5} value={form.concerns} onChange={handleInputChange} className={`${inputClass} resize-none`} placeholder="Dust mite allergies&#10;Spill protection&#10;Back pain" />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className={sectionClass}>
        <h2 className="text-base font-semibold text-white mb-5">Product Images *</h2>
        {/* Preview Grid */}
        {form.images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-4">
            {form.images.map((url, idx) => (
              <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden bg-[#0d0d1a] border border-[#2a2a40]">
                <img src={url} alt={`Product ${idx + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-red-400 hover:text-red-300"
                  title="Remove image"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                  </svg>
                </button>
                {idx === 0 && (
                  <span className="absolute bottom-1 left-1 text-[10px] font-bold bg-[#6c47ff] text-white px-1.5 py-0.5 rounded-md">MAIN</span>
                )}
              </div>
            ))}
          </div>
        )}
        {/* Upload */}
        <label
          htmlFor="pf-image-upload"
          className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#2a2a40] rounded-xl p-8 cursor-pointer hover:border-[#6c47ff]/60 transition-colors ${uploading ? "opacity-60 pointer-events-none" : ""}`}
        >
          {uploading ? (
            <>
              <svg className="animate-spin h-8 w-8 text-[#6c47ff]" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              <span className="text-sm text-[#8888aa]">Uploading to Cloudinary…</span>
            </>
          ) : (
            <>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6c47ff" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <span className="text-sm font-medium text-[#c0c0d8]">Click to upload images</span>
              <span className="text-xs text-[#4a4a6a]">PNG, JPG, WEBP · Multiple allowed · Direct to Cloudinary</span>
            </>
          )}
          <input id="pf-image-upload" type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
        </label>
      </div>

      {/* Status Toggles */}
      <div className={sectionClass}>
        <h2 className="text-base font-semibold text-white mb-5">Status & Flags</h2>
        <div className="flex flex-wrap gap-6">
          {[
            { name: "inStock", label: "In Stock", checked: form.inStock },
            { name: "featured", label: "Featured", checked: form.featured },
            { name: "bestseller", label: "Bestseller", checked: form.bestseller },
          ].map(({ name, label, checked }) => (
            <label key={name} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  name={name}
                  checked={checked}
                  onChange={handleInputChange}
                  className="sr-only"
                />
                <div className={`w-11 h-6 rounded-full transition-colors duration-200 ${checked ? "bg-[#6c47ff]" : "bg-[#2a2a40]"}`} />
                <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${checked ? "translate-x-5" : ""}`} />
              </div>
              <span className="text-sm font-medium text-[#c0c0d8] group-hover:text-white transition-colors">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end">
        <button
          type="button"
          onClick={() => router.push("/admin/dashboard")}
          className="px-6 py-3 border border-[#2a2a40] rounded-xl text-[#8888aa] hover:text-white hover:border-[#4a4a6a] transition-all text-sm font-medium"
        >
          Cancel
        </button>
        <button
          id="pf-submit-btn"
          type="submit"
          disabled={saving || uploading}
          className="px-8 py-3 bg-gradient-to-r from-[#6c47ff] to-[#9b6dff] text-white font-semibold rounded-xl hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-[#6c47ff]/25 text-sm"
        >
          {saving ? "Saving…" : mode === "edit" ? "Save Changes" : "Create Product"}
        </button>
      </div>
    </form>
  );
}
