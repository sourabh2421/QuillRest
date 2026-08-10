import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { verifyAdminSession } from "@/lib/auth";
import { formatDBProduct } from "@/lib/db-products";
import mongoose from "mongoose";

interface Params {
  params: Promise<{ id: string }>;
}

// GET /api/products/[id] — public
export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  try {
    await connectDB();
    let doc = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      doc = await Product.findById(id).lean();
    }
    if (!doc) {
      doc = await Product.findOne({ slug: id }).lean();
    }
    if (!doc) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ product: formatDBProduct(doc) });
  } catch (err) {
    console.error("[GET /api/products/[id]]", err);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

// PUT /api/products/[id] — admin only, update
export async function PUT(req: NextRequest, { params }: Params) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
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
    const product = await Product.findByIdAndUpdate(
      id,
      {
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
      },
      { new: true, runValidators: true }
    ).lean();

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product: formatDBProduct(product) });
  } catch (err: any) {
    console.error("[PUT /api/products/[id]]", err);
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e: any) => e.message);
      return NextResponse.json({ error: messages.join("; ") }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

// DELETE /api/products/[id] — admin only
export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  try {
    await connectDB();
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/products/[id]]", err);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
