import { connectDB } from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import type { IProduct } from "@/lib/models/Product";
import DashboardClient from "@/components/admin/DashboardClient";

export const dynamic = "force-dynamic";

async function getProducts(): Promise<IProduct[]> {
  await connectDB();
  const products = await Product.find({}).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(products));
}

export default async function AdminDashboardPage() {
  const products = await getProducts();
  return <DashboardClient initialProducts={products} />;
}
