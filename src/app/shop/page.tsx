import React from "react";
import { getAllProductsFromDB } from "@/lib/db-products";
import ShopClient from "@/components/ShopClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ShopPage() {
  const products = await getAllProductsFromDB();
  return <ShopClient initialProducts={products} />;
}
