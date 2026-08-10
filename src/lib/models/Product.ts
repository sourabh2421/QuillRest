import mongoose, { Schema, model, models } from "mongoose";
import { PRODUCT_CATEGORIES, ProductCategory } from "@/lib/productCategories";

export type { ProductCategory };

export interface IProduct {
  _id: mongoose.Types.ObjectId;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  sizes: string[];
  images: string[];
  features: string[];
  concerns: string[];
  featured: boolean;
  bestseller: boolean;
  inStock: boolean;
  isPlaceholderImage?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: [true, "Product name is required"], trim: true },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: PRODUCT_CATEGORIES,
        message: "Invalid category: {VALUE}",
      },
    },
    description: { type: String, required: [true, "Description is required"], trim: true },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price cannot be negative"] },
    sizes: { type: [String], default: [] },
    images: { type: [String], default: [] },
    features: { type: [String], default: [] },
    concerns: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    isPlaceholderImage: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Prevent model re-registration on hot reload
const Product = models.Product || model<IProduct>("Product", ProductSchema);

export { PRODUCT_CATEGORIES };
export default Product;
