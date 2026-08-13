"use client";

import { useState, useEffect } from "react";
import type { IProduct } from "@/lib/models/Product";
import { CATEGORY_LABELS } from "@/lib/productCategories";
import Link from "next/link";
import LogoutButton from "@/components/admin/LogoutButton";
import {
  Package,
  Monitor,
  Sun,
  Moon,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  ChevronsRight,
  Star,
  Award,
  Layers,
} from "lucide-react";

interface DashboardClientProps {
  initialProducts: IProduct[];
}

export default function DashboardClient({ initialProducts }: DashboardClientProps) {
  const [products, setProducts] = useState<IProduct[]>(initialProducts);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Persistent Theme State
  const [isDark, setIsDark] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedNav, setSelectedNav] = useState("Products");

  useEffect(() => {
    const saved = localStorage.getItem("qr_admin_theme");
    if (saved !== null) {
      setIsDark(saved === "dark");
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("qr_admin_theme", isDark ? "dark" : "light");
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  }, [isDark, mounted]);

  const filtered = products.filter((p) => {
    const matchSearch =
      !search || p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      categoryFilter === "all" || p.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => (p._id as any).toString() !== id));
      } else {
        const d = await res.json();
        alert(d.error ?? "Failed to delete product");
      }
    } finally {
      setDeletingId(null);
    }
  }

  async function handleToggleStock(id: string) {
    setTogglingId(id);
    try {
      const res = await fetch(`/api/products/${id}/toggle-stock`, { method: "PATCH" });
      if (res.ok) {
        const data = await res.json();
        setProducts((prev) =>
          prev.map((p) =>
            (p._id as any).toString() === id ? { ...p, inStock: data.inStock } : p
          )
        );
      }
    } finally {
      setTogglingId(null);
    }
  }

  // Stats
  const totalProducts = products.length;
  const inStockCount = products.filter((p) => p.inStock).length;
  const featuredCount = products.filter((p) => p.featured).length;
  const bestsellersCount = products.filter((p) => p.bestseller).length;

  // Colors based on theme state
  const colorPrimary = isDark ? "#f8fafc" : "#0f172a";
  const colorSecondary = isDark ? "#94a3b8" : "#64748b";
  const bgMain = isDark ? "#09090b" : "#f8fafc";
  const bgCard = isDark ? "#13131f" : "#ffffff";
  const bgInput = isDark ? "#181826" : "#ffffff";
  const bgSidebar = isDark ? "#0f0f17" : "#ffffff";
  const borderColor = isDark ? "#242436" : "#cbd5e1";

  return (
    <div
      style={{ backgroundColor: bgMain, color: colorPrimary }}
      className="flex min-h-screen w-full font-sans transition-colors duration-200"
    >
      <div className="flex w-full transition-colors duration-200">
        
        {/* Collapsible Sidebar */}
        <aside
          style={{ backgroundColor: bgSidebar, borderColor: borderColor }}
          className={`sticky top-0 h-screen shrink-0 border-r transition-all duration-300 ease-in-out ${
            sidebarOpen ? "w-64" : "w-20"
          } p-4 shadow-sm flex flex-col justify-between z-20`}
        >
          <div className="space-y-6">
            {/* Logo Section */}
            <div style={{ borderColor: borderColor }} className="border-b pb-5">
              <div className="flex items-center gap-3 px-1">
                <div className="grid size-11 shrink-0 place-content-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-md text-white">
                  <Layers className="h-6 w-6 text-white stroke-[2.2]" />
                </div>
                {sidebarOpen && (
                  <div className="transition-opacity duration-200 overflow-hidden">
                    <span
                      style={{ color: colorPrimary }}
                      className="block text-base font-extrabold tracking-tight"
                    >
                      Quill Rest
                    </span>
                    <span
                      style={{ color: colorSecondary }}
                      className="block text-xs font-semibold"
                    >
                      Admin Portal
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Nav Options */}
            <div className="space-y-2">
              <SidebarOption
                Icon={Package}
                title="Products"
                selected={selectedNav}
                setSelected={setSelectedNav}
                open={sidebarOpen}
                href="/admin/dashboard"
                isDark={isDark}
              />
              <SidebarOption
                Icon={Plus}
                title="Add Product"
                selected={selectedNav}
                setSelected={setSelectedNav}
                open={sidebarOpen}
                href="/admin/products/new"
                isDark={isDark}
              />
              <SidebarOption
                Icon={Monitor}
                title="View Website"
                selected={selectedNav}
                setSelected={setSelectedNav}
                open={sidebarOpen}
                href="/"
                external
                isDark={isDark}
              />
            </div>
          </div>

          {/* Toggle Sidebar Button */}
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ borderColor: borderColor }}
            className="border-t transition-colors hover:bg-slate-500/10 w-full rounded-xl mt-auto pt-3 cursor-pointer"
          >
            <div className="flex items-center p-2.5">
              <div className="grid size-8 place-content-center">
                <ChevronsRight
                  style={{ color: colorSecondary }}
                  className={`h-5 w-5 transition-transform duration-300 ${
                    sidebarOpen ? "rotate-180" : ""
                  }`}
                />
              </div>
              {sidebarOpen && (
                <span
                  style={{ color: colorSecondary }}
                  className="text-sm font-medium ml-2"
                >
                  Collapse Sidebar
                </span>
              )}
            </div>
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto min-h-screen space-y-8">
          
          {/* Header Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
            <div>
              <h1
                style={{ color: colorPrimary }}
                className="text-3xl lg:text-4xl font-extrabold tracking-tight"
              >
                Products & Inventory
              </h1>
              <p style={{ color: colorSecondary }} className="text-sm md:text-base mt-1.5 font-medium">
                Manage your store catalogue, pricing, and stock status in real-time.
              </p>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
              {/* Add Product Button */}
              <Link
                href="/admin/products/new"
                id="add-product-btn"
                style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
                className="inline-flex items-center gap-2.5 px-5 py-3 !bg-indigo-600 hover:!bg-indigo-700 !text-white text-sm font-bold rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="h-4.5 w-4.5 text-white stroke-[2.5]" />
                <span className="!text-white font-bold">Add Product</span>
              </Link>

              {/* Theme Switcher Button */}
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                style={{
                  backgroundColor: bgCard,
                  borderColor: borderColor,
                  color: colorPrimary,
                }}
                className="flex h-11 px-4 items-center justify-center gap-2 rounded-xl border hover:opacity-90 transition-all shadow-xs cursor-pointer font-bold text-xs"
                title="Toggle Dark/Light Mode"
              >
                {isDark ? (
                  <>
                    <Sun className="h-4.5 w-4.5 text-amber-400 fill-amber-400/20" />
                    <span style={{ color: colorPrimary }}>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4.5 w-4.5 text-indigo-600 fill-indigo-600/20" />
                    <span style={{ color: colorPrimary }}>Dark Mode</span>
                  </>
                )}
              </button>

              {/* Sign Out */}
              <LogoutButton />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Products */}
            <div
              style={{ backgroundColor: bgCard, borderColor: borderColor }}
              className="p-6 rounded-2xl border shadow-xs hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 bg-indigo-500/10 rounded-xl">
                  <Package className="h-6 w-6 text-indigo-500" />
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                  Live DB
                </span>
              </div>
              <div>
                <h3 style={{ color: colorSecondary }} className="font-semibold text-xs uppercase tracking-wider mb-1">
                  Total Products
                </h3>
                <p style={{ color: colorPrimary }} className="text-3xl font-extrabold">{totalProducts}</p>
              </div>
            </div>

            {/* In Stock */}
            <div
              style={{ backgroundColor: bgCard, borderColor: borderColor }}
              className="p-6 rounded-2xl border shadow-xs hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 bg-emerald-500/10 rounded-xl">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                  {Math.round((inStockCount / (totalProducts || 1)) * 100)}%
                </span>
              </div>
              <div>
                <h3 style={{ color: colorSecondary }} className="font-semibold text-xs uppercase tracking-wider mb-1">
                  In Stock
                </h3>
                <p className="text-3xl font-extrabold text-emerald-500">{inStockCount}</p>
              </div>
            </div>

            {/* Featured */}
            <div
              style={{ backgroundColor: bgCard, borderColor: borderColor }}
              className="p-6 rounded-2xl border shadow-xs hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 bg-amber-500/10 rounded-xl">
                  <Star className="h-6 w-6 text-amber-500" />
                </div>
                <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full">
                  Homepage
                </span>
              </div>
              <div>
                <h3 style={{ color: colorSecondary }} className="font-semibold text-xs uppercase tracking-wider mb-1">
                  Featured Items
                </h3>
                <p className="text-3xl font-extrabold text-amber-500">{featuredCount}</p>
              </div>
            </div>

            {/* Bestsellers */}
            <div
              style={{ backgroundColor: bgCard, borderColor: borderColor }}
              className="p-6 rounded-2xl border shadow-xs hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 bg-pink-500/10 rounded-xl">
                  <Award className="h-6 w-6 text-pink-500" />
                </div>
                <span className="text-xs font-bold text-pink-500 bg-pink-500/10 px-2.5 py-1 rounded-full">
                  Top Rank
                </span>
              </div>
              <div>
                <h3 style={{ color: colorSecondary }} className="font-semibold text-xs uppercase tracking-wider mb-1">
                  Bestsellers
                </h3>
                <p className="text-3xl font-extrabold text-pink-500">{bestsellersCount}</p>
              </div>
            </div>
          </div>

          {/* Search & Category Filter Section */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            <div className="relative flex-1 max-w-lg">
              <Search
                style={{ color: colorSecondary }}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5"
              />
              <input
                id="dashboard-search"
                type="text"
                placeholder="Search products by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  backgroundColor: bgInput,
                  borderColor: borderColor,
                  color: colorPrimary,
                }}
                className="w-full pl-11 pr-4 py-3 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all shadow-xs"
              />
            </div>

            <div className="flex items-center gap-3">
              <select
                id="dashboard-category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{
                  backgroundColor: bgInput,
                  borderColor: borderColor,
                  color: colorPrimary,
                }}
                className="px-4 py-3 border rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all shadow-xs cursor-pointer"
              >
                <option value="all">All Categories ({products.length})</option>
                {Object.entries(CATEGORY_LABELS).map(([slug, label]) => {
                  const count = products.filter((p) => p.category === slug).length;
                  return (
                    <option key={slug} value={slug}>
                      {label} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* Product Data Table */}
          {filtered.length === 0 ? (
            <div
              style={{ backgroundColor: bgCard, borderColor: borderColor }}
              className="rounded-2xl border p-16 text-center shadow-xs"
            >
              <Package style={{ color: colorSecondary }} className="mx-auto h-12 w-12 mb-3" />
              <p style={{ color: colorSecondary }} className="text-sm font-medium">
                {products.length === 0
                  ? "No products found in database — add your first product."
                  : "No products match your search or category filter."}
              </p>
            </div>
          ) : (
            <div
              style={{ backgroundColor: bgCard, borderColor: borderColor }}
              className="rounded-2xl border overflow-hidden shadow-xs"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead
                    style={{
                      backgroundColor: isDark ? "#181827" : "#f1f5f9",
                      borderColor: borderColor,
                    }}
                    className="border-b text-xs font-bold uppercase tracking-wider"
                  >
                    <tr>
                      <th style={{ color: colorSecondary }} className="px-6 py-4">Product</th>
                      <th style={{ color: colorSecondary }} className="px-6 py-4">Category</th>
                      <th style={{ color: colorSecondary }} className="px-6 py-4">Price</th>
                      <th style={{ color: colorSecondary }} className="px-6 py-4">Stock Status</th>
                      <th style={{ color: colorSecondary }} className="px-6 py-4">Badges</th>
                      <th style={{ color: colorSecondary }} className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody style={{ borderColor: borderColor }} className="divide-y">
                    {filtered.map((product) => {
                      const id = (product._id as any).toString();
                      const isDeleting = deletingId === id;
                      const isToggling = togglingId === id;

                      return (
                        <tr
                          key={id}
                          className="hover:opacity-90 transition-colors"
                        >
                          {/* Product Image & Name */}
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {product.images?.[0] ? (
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-12 h-12 rounded-xl object-cover border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex-shrink-0"
                                />
                              ) : (
                                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-400 flex-shrink-0">
                                  <Package className="h-5 w-5" />
                                </div>
                              )}
                              <div>
                                <p style={{ color: colorPrimary }} className="font-bold leading-snug">
                                  {product.name}
                                </p>
                                <p style={{ color: colorSecondary }} className="text-xs mt-0.5 font-medium">
                                  {product.sizes?.length ? `${product.sizes.length} size(s)` : "Standard"}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Category Badge */}
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-500/10 text-indigo-500">
                              {CATEGORY_LABELS[product.category] ?? product.category}
                            </span>
                          </td>

                          {/* Price */}
                          <td style={{ color: colorPrimary }} className="px-6 py-4 font-bold text-base">
                            ₹{product.price.toLocaleString("en-IN")}
                          </td>

                          {/* Stock Toggle */}
                          <td className="px-6 py-4">
                            <button
                              type="button"
                              onClick={() => handleToggleStock(id)}
                              disabled={isToggling}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50 cursor-pointer ${
                                product.inStock
                                  ? "bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25"
                                  : "bg-red-500/15 text-red-500 hover:bg-red-500/25"
                              }`}
                            >
                              {product.inStock ? (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              ) : (
                                <XCircle className="h-3.5 w-3.5" />
                              )}
                              {isToggling ? "Updating..." : product.inStock ? "In Stock" : "Out of Stock"}
                            </button>
                          </td>

                          {/* Badges */}
                          <td className="px-6 py-4">
                            <div className="flex gap-1.5 flex-wrap">
                              {product.featured && (
                                <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-500 text-[11px] font-bold">
                                  Featured
                                </span>
                              )}
                              {product.bestseller && (
                                <span className="px-2 py-0.5 rounded-md bg-pink-500/15 text-pink-500 text-[11px] font-bold">
                                  Bestseller
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Actions */}
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link
                                href={`/admin/products/${id}/edit`}
                                style={{ color: colorSecondary }}
                                className="p-2 rounded-xl hover:text-indigo-500 hover:bg-indigo-500/10 transition-colors"
                                title="Edit Product"
                              >
                                <Edit2 className="h-4 w-4" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleDelete(id, product.name)}
                                disabled={isDeleting}
                                style={{ color: colorSecondary }}
                                className="p-2 rounded-xl hover:text-red-500 hover:bg-red-500/10 transition-colors disabled:opacity-50 cursor-pointer"
                                title="Delete Product"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

const SidebarOption = ({
  Icon,
  title,
  selected,
  setSelected,
  open,
  href,
  external,
  isDark,
}: {
  Icon: any;
  title: string;
  selected: string;
  setSelected: (val: string) => void;
  open: boolean;
  href?: string;
  external?: boolean;
  isDark: boolean;
}) => {
  const isSelected = selected === title;

  return (
    <div
      onClick={() => {
        setSelected(title);
        if (href && !external) {
          window.location.href = href;
        } else if (href && external) {
          window.open(href, "_blank");
        }
      }}
      style={{
        backgroundColor: isSelected ? "#4f46e5" : "transparent",
        color: isSelected ? "#ffffff" : isDark ? "#cbd5e1" : "#475569",
      }}
      className="relative flex h-11 w-full items-center rounded-xl transition-all duration-200 cursor-pointer hover:opacity-90 font-medium"
    >
      <div className="grid h-full w-12 place-content-center">
        <Icon className="h-4.5 w-4.5" />
      </div>

      {open && <span className="text-sm font-semibold leading-none">{title}</span>}
    </div>
  );
};
