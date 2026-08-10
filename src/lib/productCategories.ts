// Shared constants — safe to import in both Server and Client Components
// (no mongoose dependency)

export const PRODUCT_CATEGORIES = [
  "mattress-protectors",
  "travel-neck-pillows",
  "memory-foam-pillows",
  "kids-pillows",
  "car-headrest-backrest",
  "orthopedic-cushions",
  "comforters-dohar-bags",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "mattress-protectors": "Mattress Protectors",
  "travel-neck-pillows": "Travel Neck Pillows",
  "memory-foam-pillows": "Memory Foam Pillows",
  "kids-pillows": "Kids Pillows",
  "car-headrest-backrest": "Car Headrest & Backrest",
  "orthopedic-cushions": "Orthopedic Cushions",
  "comforters-dohar-bags": "Comforters, Dohars & Bags",
};
