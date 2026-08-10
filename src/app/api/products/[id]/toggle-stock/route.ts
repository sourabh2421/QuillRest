import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { verifyAdminSession } from "@/lib/auth";

interface Params {
  params: Promise<{ id: string }>;
}

// PATCH /api/products/[id]/toggle-stock — admin only
export async function PATCH(_req: NextRequest, { params }: Params) {
  const session = await verifyAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  try {
    await connectDB();
    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    product.inStock = !product.inStock;
    await product.save();

    return NextResponse.json({ product, inStock: product.inStock });
  } catch (err) {
    console.error("[PATCH /api/products/[id]/toggle-stock]", err);
    return NextResponse.json({ error: "Failed to toggle stock" }, { status: 500 });
  }
}
