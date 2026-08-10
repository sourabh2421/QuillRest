import React from "react";
import { getAllProductsFromDB } from "@/lib/db-products";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";
export const revalidate = 0; // Always fetch fresh products on load

export default async function Home() {
  const products = await getAllProductsFromDB();
  return <HomeClient initialProducts={products} />;
}
