import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/lib/models/Product";
import { products as staticProducts, type Product } from "@/lib/products";
import mongoose from "mongoose";

export function formatDBProduct(doc: any): Product {
  const idStr = doc._id ? doc._id.toString() : (doc.slug || "");
  const mainImage =
    doc.images && doc.images.length > 0
      ? doc.images[0]
      : doc.image || "/images/placeholder.jpg";

  return {
    _id: idStr,
    slug: idStr,
    name: doc.name || "",
    categorySlug: doc.category || doc.categorySlug || "all",
    category: doc.category || doc.categorySlug || "all",
    description: doc.description || "",
    sizes: doc.sizes || [],
    colors: doc.colors || [],
    price: doc.price ?? null,
    originalPrice: doc.originalPrice,
    discountPercent: doc.discountPercent,
    image: mainImage,
    images: doc.images && doc.images.length > 0 ? doc.images : [mainImage],
    bestseller: !!doc.bestseller,
    featured: !!doc.featured,
    inStock: doc.inStock !== false,
    features: doc.features || [],
    concerns: doc.concerns || [],
    rating: doc.rating || { score: 4.8, count: 18 },
  };
}

export async function getAllProductsFromDB(): Promise<Product[]> {
  try {
    await connectDB();
    const Model = (ProductModel as any).default || ProductModel;
    const docs = await Model.find({}).sort({ createdAt: -1 }).lean();
    const formatted = docs.map(formatDBProduct);
    if (formatted.length > 0) {
      return formatted;
    }
  } catch (err) {
    console.error("Error fetching products from DB, falling back to static dataset:", err);
  }
  return staticProducts;
}

export async function getProductByIdFromDB(idOrSlug: string): Promise<Product | null> {
  try {
    await connectDB();
    const Model = (ProductModel as any).default || ProductModel;
    let doc = null;

    if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
      doc = await Model.findById(idOrSlug).lean();
    }

    if (!doc) {
      doc = await Model.findOne({ slug: idOrSlug }).lean();
    }

    if (doc) {
      return formatDBProduct(doc);
    }
  } catch (err) {
    console.error("Error fetching product by ID from DB:", err);
  }

  // Fallback lookup in static data if not found in DB
  const staticMatch = staticProducts.find(
    (p) => p.slug === idOrSlug || p._id === idOrSlug
  );
  return staticMatch || null;
}

export async function getProductsByCategoryFromDB(categorySlug: string): Promise<Product[]> {
  try {
    await connectDB();
    const Model = (ProductModel as any).default || ProductModel;
    const docs = await Model.find({ category: categorySlug }).sort({ createdAt: -1 }).lean();
    const formatted = docs.map(formatDBProduct);
    if (formatted.length > 0) {
      return formatted;
    }
  } catch (err) {
    console.error("Error fetching products by category from DB:", err);
  }

  return staticProducts.filter(
    (p) => p.categorySlug === categorySlug || p.category === categorySlug
  );
}
