import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { verifyAdminSession } from "@/lib/auth";
import { formatDBProduct } from "@/lib/db-products";

// GET /api/products — public, list all products
export async function GET() {
  try {
    await connectDB();
    const rawProducts = await Product.find({}).sort({ createdAt: -1 }).lean();
    const products = rawProducts.map(formatDBProduct);
    return NextResponse.json({ products });
  } catch (err) {
    console.error("[GET /api/products]", err);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

// POST /api/products — admin only, create product
export async function POST(req: NextRequest) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { name, category, description, price, images } = body;

    // Server-side validation
    const missing: string[] = [];
    if (!name?.trim()) missing.push("name");
    if (!category) missing.push("category");
    if (!description?.trim()) missing.push("description");
    if (price === undefined || price === null || isNaN(Number(price))) missing.push("price");
    if (!images || !Array.isArray(images) || images.length === 0) missing.push("at least one image");

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    await connectDB();
    const productDoc = await Product.create({
      name: name.trim(),
      category,
      description: description.trim(),
      price: Number(price),
      images,
      sizes: body.sizes ?? [],
      features: body.features ?? [],
      concerns: body.concerns ?? [],
      featured: body.featured ?? false,
      bestseller: body.bestseller ?? false,
      inStock: body.inStock ?? true,
    });

    const product = formatDBProduct(productDoc.toObject());
    return NextResponse.json({ product }, { status: 201 });
  } catch (err: any) {
    console.error("[POST /api/products]", err);
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e: any) => e.message);
      return NextResponse.json({ error: messages.join("; ") }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
