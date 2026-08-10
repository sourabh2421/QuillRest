import mongoose from "mongoose";
import { config } from "dotenv";
import { resolve } from "path";
import Product from "../src/lib/models/Product";

// Load environment variables from .env.local
config({ path: resolve(process.cwd(), ".env.local") });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI is missing in .env.local");
  process.exit(1);
}

interface CatalogueProduct {
  name: string;
  category:
    | "mattress-protectors"
    | "travel-neck-pillows"
    | "memory-foam-pillows"
    | "kids-pillows"
    | "car-headrest-backrest"
    | "orthopedic-cushions"
    | "comforters-dohar-bags";
  description: string;
  price: number;
  sizes: string[];
  features: string[];
  concerns?: string[];
  image: string;
}

const catalogueProducts: CatalogueProduct[] = [
  // CATEGORY: Mattress Protectors
  {
    name: "Waterproof Mattress Protector/Cover (Single Bed)",
    category: "mattress-protectors",
    price: 899,
    sizes: ["36x72", "36x75", "36x78"],
    description: "Premium waterproof fitted mattress protector, soft terry cotton top with waterproof backing.",
    features: ["Waterproof", "Terry cotton", "Colors: Red, White, Beige, Grey, Black"],
    image: "/images/products/waterproof-mattress-protector.jpg",
  },
  {
    name: "Waterproof Mattress Protector/Cover (Double Bed)",
    category: "mattress-protectors",
    price: 1299,
    sizes: ["72x72", "72x75", "72x78"],
    description: "Premium waterproof fitted mattress protector, soft terry cotton top with waterproof backing.",
    features: ["Waterproof", "Terry cotton", "Colors: Red, White, Beige, Grey, Black"],
    image: "/images/products/waterproof-mattress-protector.jpg",
  },

  // CATEGORY: Travel Neck Pillows
  {
    name: "C-Shape Memory Foam Neck Pillow",
    category: "travel-neck-pillows",
    price: 399,
    sizes: ["12x12x3.5in"],
    description: "Ergonomic memory foam travel neck pillow for comfortable support on the go.",
    features: ["Colors: Blue, Beige, Grey, Black, Red, Green, Pink, Olive"],
    image: "/images/products/c-shape-travel-pillow.jpg",
  },
  {
    name: "U-Shape Memory Foam Neck Pillow",
    category: "travel-neck-pillows",
    price: 449,
    sizes: ["12x12x3.5in"],
    description: "Ergonomic memory foam travel neck pillow for comfortable support on the go.",
    features: ["Colors: Blue, Beige, Grey, Black, Red, Green, Pink, Olive"],
    image: "/images/products/u-shape-travel-pillow.jpg",
  },
  {
    name: "Zig-Zag Memory Foam Neck Pillow",
    category: "travel-neck-pillows",
    price: 599,
    sizes: ["12x12x3.5in"],
    description: "Ergonomic memory foam travel neck pillow for comfortable support on the go.",
    features: ["Ergonomic zig-zag design", "Adjustable strap", "Colors: Blue, Beige, Grey, Black, Red, Green, Pink, Olive"],
    image: "/images/products/zig-zag-travel-pillow.jpg",
  },
  {
    name: "High Neck Pillow",
    category: "travel-neck-pillows",
    price: 549,
    sizes: ["12x12x3.5in"],
    description: "Ergonomic memory foam travel neck pillow for comfortable support on the go.",
    features: ["Extra height support", "Colors: Blue, Beige, Grey, Black, Red, Green, Pink, Olive"],
    image: "/images/products/high-neck-travel-pillow.jpg",
  },
  {
    name: "Neck Pillow with Eye Mask (Travel Set)",
    category: "travel-neck-pillows",
    price: 649,
    sizes: ["12x12x3.5in"],
    description: "Ergonomic memory foam travel neck pillow for comfortable support on the go.",
    features: ["Includes matching eye mask", "Travel bundle", "Colors: Blue, Beige, Grey, Black, Red, Green, Pink, Olive"],
    image: "/images/products/neck-pillow-with-eye-mask.jpg",
  },

  // CATEGORY: Memory Foam Pillows
  {
    name: "Regular Pillow",
    category: "memory-foam-pillows",
    price: 799,
    sizes: ["Small 22x14.25x4.5in", "Medium 22x15x4.5in", "Large 24x15x4.5in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/regular-memory-foam-pillow.jpg",
  },
  {
    name: "Contour Pillow",
    category: "memory-foam-pillows",
    price: 899,
    sizes: ["Small 21x13.75x3.75in", "Medium 23.75x14.75x4.5in", "Large 24x17.25x3.75in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/contour-memory-foam-pillow.jpg",
  },
  {
    name: "Cervical Pillow",
    category: "memory-foam-pillows",
    price: 999,
    sizes: ["Small 21x13.75x3.75in", "Medium 23.75x14.75x4.5in", "Large 24x17.25x3.75in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/cervical-memory-foam-pillow.jpg",
  },
  {
    name: "Super Soft Latex Feel Pillow",
    category: "memory-foam-pillows",
    price: 1099,
    sizes: ["Small 21x13.75x3.75in", "Medium 23.75x14.75x4.5in", "Large 24x17.25x3.75in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/super-soft-latex-feel-pillow.jpg",
  },
  {
    name: "Memory Foam Anti Snore Pillow",
    category: "memory-foam-pillows",
    price: 1199,
    sizes: ["Medium 23.75x14.75x4.5in", "Large 24x17.25x3.75in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/memory-foam-anti-snore-pillow.jpg",
  },
  {
    name: "Memory Foam Thin Pillow",
    category: "memory-foam-pillows",
    price: 749,
    sizes: ["24.5x15.5x4.75in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/memory-foam-thin-pillow.jpg",
  },
  {
    name: "Cervical Butterfly Pillow",
    category: "memory-foam-pillows",
    price: 1299,
    sizes: ["Medium 23.75x14.75x4.5in", "Large 24x17.25x3.75in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/cervical-butterfly-pillow.jpg",
  },
  {
    name: "Ventilated Pillow",
    category: "memory-foam-pillows",
    price: 999,
    sizes: ["Medium 23.75x15x4.5in", "Large 24x17.25x3.75in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/ventilated-pillow.jpg",
  },
  {
    name: "Ventilated Curve Pillow",
    category: "memory-foam-pillows",
    price: 1099,
    sizes: ["26x15.5x4.5in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/ventilated-curve-pillow.jpg",
  },
  {
    name: "Curve Cervical Pillow",
    category: "memory-foam-pillows",
    price: 1099,
    sizes: ["26x15.5x4.5in"],
    description: "Premium memory foam pillow for head and neck support, ergonomically designed for better sleep posture.",
    features: ["Memory foam", "Ergonomic design"],
    image: "/images/products/curve-cervical-pillow.jpg",
  },

  // CATEGORY: Kids Pillows
  {
    name: "Kids Contour Pillow",
    category: "kids-pillows",
    price: 449,
    sizes: ["18.25x10.75x3in"],
    description: "Soft memory foam pillow designed for children's comfort and proper head support.",
    features: ["Memory foam", "Child-safe design"],
    image: "/images/products/kids-contour-pillow.jpg",
  },
  {
    name: "D-Shape Pillow",
    category: "kids-pillows",
    price: 349,
    sizes: ["11.25x11.25x1.75in"],
    description: "Soft memory foam pillow designed for children's comfort and proper head support.",
    features: ["Memory foam", "Child-safe design"],
    image: "/images/products/d-shape-pillow.jpg",
  },
  {
    name: "Cat Face Pillow",
    category: "kids-pillows",
    price: 349,
    sizes: ["10x8x1.75in"],
    description: "Soft memory foam pillow designed for children's comfort and proper head support.",
    features: ["Memory foam", "Child-safe design"],
    image: "/images/products/cat-face-pillow.jpg",
  },
  {
    name: "Kids Slipping Pillow",
    category: "kids-pillows",
    price: 499,
    sizes: ["18x11x4in"],
    description: "Soft memory foam pillow designed for children's comfort and proper head support.",
    features: ["Memory foam", "Child-safe design"],
    image: "/images/products/kids-sleeping-pillow.jpg",
  },

  // CATEGORY: Car Accessories
  {
    name: "Bone Shape Headrest",
    category: "car-headrest-backrest",
    price: 349,
    sizes: ["10x4x4in"],
    description: "Memory foam car headrest/backrest for neck and back support on long drives.",
    features: ["Memory foam", "Car seat compatible"],
    image: "/images/products/bone-shape-car-headrest.jpg",
  },
  {
    name: "Dextra Shape Headrest",
    category: "car-headrest-backrest",
    price: 449,
    sizes: ["11x8x4.5in"],
    description: "Memory foam car headrest/backrest for neck and back support on long drives.",
    features: ["Memory foam", "Car seat compatible"],
    image: "/images/products/dextra-shape-car-cushion.jpg",
  },
  {
    name: "Slim Backrest",
    category: "car-headrest-backrest",
    price: 799,
    sizes: ["17.5x15.5x2.25in"],
    description: "Memory foam car headrest/backrest for neck and back support on long drives.",
    features: ["Memory foam", "Car seat compatible"],
    image: "/images/products/slim-backrest-car-lumbar.jpg",
  },
  {
    name: "Bolt Shape Headrest",
    category: "car-headrest-backrest",
    price: 349,
    sizes: ["10x4x4in"],
    description: "Memory foam car headrest/backrest for neck and back support on long drives.",
    features: ["Memory foam", "Car seat compatible"],
    image: "/images/products/bolt-shape-car-cushion.jpg",
  },
  {
    name: "Long Headrest",
    category: "car-headrest-backrest",
    price: 449,
    sizes: ["14x7.5x4.25in"],
    description: "Memory foam car headrest/backrest for neck and back support on long drives.",
    features: ["Memory foam", "Car seat compatible"],
    image: "/images/products/long-car-headrest.jpg",
  },
  {
    name: "Small Headrest",
    category: "car-headrest-backrest",
    price: 399,
    sizes: ["11.25x7.75x4.25in"],
    description: "Memory foam car headrest/backrest for neck and back support on long drives.",
    features: ["Memory foam", "Car seat compatible"],
    image: "/images/products/small-car-headrest.jpg",
  },

  // CATEGORY: Orthopedic Cushions
  {
    name: "Donut Pillow",
    category: "orthopedic-cushions",
    price: 699,
    sizes: ["80x14x2.5in"],
    description: "Orthopedic donut cushion for pressure relief while sitting.",
    features: ["Memory foam", "Orthopedic support"],
    image: "/images/products/donut-pillow.jpg",
  },
  {
    name: "Ultra Slim Chair Backrest",
    category: "orthopedic-cushions",
    price: 899,
    sizes: ["Standard"],
    description: "Slim lumbar support backrest for office and car seating.",
    features: ["Memory foam", "Orthopedic support"],
    image: "/images/products/ultra-slim-chair-backrest.jpg",
  },
  {
    name: "COCCYX Cushion Double Hole",
    category: "orthopedic-cushions",
    price: 1099,
    sizes: ["Standard"],
    description: "Orthopedic seat cushion with double-hole design for tailbone pressure relief.",
    features: ["Memory foam", "Orthopedic support"],
    image: "/images/products/coccyx-cushion-double-hole.jpg",
  },
  {
    name: "Knee Support Cushion for Chairs",
    category: "orthopedic-cushions",
    price: 599,
    sizes: ["Standard"],
    description: "Memory foam knee support cushion for seated comfort.",
    features: ["Memory foam", "Orthopedic support"],
    image: "/images/products/knee-support-cushion-for-chairs.jpg",
  },
  {
    name: "Wedge Pillow",
    category: "orthopedic-cushions",
    price: 899,
    sizes: ["Standard"],
    description: "Wedge-shaped orthopedic support cushion.",
    features: ["Memory foam", "Orthopedic support"],
    image: "/images/products/orthopedic-wedge-pillow.jpg",
  },
  {
    name: "COCCYX Cushion U-Shape/Key Hole",
    category: "orthopedic-cushions",
    price: 1199,
    sizes: ["Standard"],
    description: "U-shape orthopedic seat cushion for coccyx and tailbone relief.",
    features: ["Memory foam", "Orthopedic support"],
    image: "/images/products/coccyx-cushion-u-shape.jpg",
  },

  // CATEGORY: Comforters & Bags
  {
    name: "Comforter Reversable (Purple/Navy)",
    category: "comforters-dohar-bags",
    price: 1599,
    sizes: ["220x230, 200 GSM"],
    description: "Soft reversible comforter, breathable and lightweight for year-round use.",
    features: ["Reversible", "200 GSM", "All-season"],
    image: "/images/products/comforter-reversible-200-gsm.jpg",
  },
  {
    name: "Comforter Reversable (Sage/Olive)",
    category: "comforters-dohar-bags",
    price: 1599,
    sizes: ["220x230, 200 GSM"],
    description: "Soft reversible comforter, breathable and lightweight for year-round use.",
    features: ["Reversible", "200 GSM", "All-season"],
    image: "/images/products/comforter-reversible-200-gsm.jpg",
  },
  {
    name: "Comforter Reversable (Coral/Rust)",
    category: "comforters-dohar-bags",
    price: 1599,
    sizes: ["220x230, 200 GSM"],
    description: "Soft reversible comforter, breathable and lightweight for year-round use.",
    features: ["Reversible", "200 GSM", "All-season"],
    image: "/images/products/comforter-reversible-200-gsm.jpg",
  },
  {
    name: "Comforter (400 GSM)",
    category: "comforters-dohar-bags",
    price: 2199,
    sizes: ["220x230, 400 GSM"],
    description: "Premium 400 GSM comforter for extra warmth and comfort.",
    features: ["400 GSM", "Extra warmth", "Quilted design"],
    image: "/images/products/comforter-heavy-400-gsm.jpg",
  },
  {
    name: "Dohar",
    category: "comforters-dohar-bags",
    price: 1299,
    sizes: ["220x230"],
    description: "Lightweight quilted dohar, perfect for all-season use.",
    features: ["Cotton quilted", "Lightweight", "Traditional design"],
    image: "/images/products/traditional-cotton-dohar.jpg",
  },
  {
    name: "Bin Bag",
    category: "comforters-dohar-bags",
    price: 349,
    sizes: ["24L"],
    description: "Durable storage bin bag, 24L capacity.",
    features: ["24L Capacity", "Durable material"],
    image: "/images/products/heavy-duty-bin-bag-24l.jpg",
  },
  {
    name: "PVC Gifting Bag",
    category: "comforters-dohar-bags",
    price: 249,
    sizes: ["Standard"],
    description: "Transparent PVC gifting bag, ideal for hampers and gifts.",
    features: ["Clear PVC", "Heavy duty handles"],
    image: "/images/products/pvc-gifting-bag.jpg",
  },
  {
    name: "Jute Bag",
    category: "comforters-dohar-bags",
    price: 199,
    sizes: ["Standard"],
    description: "Eco-friendly jute tote bag, say no to plastic.",
    features: ["Eco-friendly jute", "Durable tote"],
    image: "/images/products/eco-jute-bag.jpg",
  },
  {
    name: "Canvas Bag",
    category: "comforters-dohar-bags",
    price: 299,
    sizes: ["Standard"],
    description: "Durable canvas tote bag for everyday use.",
    features: ["100% Cotton canvas", "Everyday tote"],
    image: "/images/products/canvas-tote-bag.jpg",
  },
];

async function seedCatalogue() {
  try {
    console.log("🔌 Connecting to MongoDB Atlas...");
    await mongoose.connect(MONGODB_URI!);
    console.log("✅ Connected to MongoDB");

    // Clean existing products to avoid duplicates
    await Product.deleteMany({});
    console.log("🧹 Cleared old product entries");

    const insertedProducts = [];

    for (const item of catalogueProducts) {
      const doc = await Product.create({
        name: item.name,
        category: item.category,
        description: item.description,
        price: item.price,
        sizes: item.sizes,
        features: item.features,
        concerns: item.concerns ?? [],
        images: [item.image],
        inStock: true,
        featured: item.name.includes("Contour") || item.name.includes("Cervical") || item.name.includes("Donut"),
        bestseller: item.price > 800 && item.price < 1500,
        isPlaceholderImage: false,
      });

      insertedProducts.push(doc);
    }

    console.log(`\n✅ Successfully seeded ${insertedProducts.length} catalogue products with local product images!\n`);

    console.log("------------------------------------------------------------");
    console.log("FULL SEEDED PRODUCT CATALOGUE WITH LOCAL IMAGES:");
    console.log("------------------------------------------------------------");
    
    insertedProducts.forEach((p, idx) => {
      console.log(
        `${(idx + 1).toString().padStart(2, " ")}. [${p.category}] ${p.name.padEnd(50, " ")} | ₹${p.price} | Image: ${p.images[0]}`
      );
    });
    
    console.log("------------------------------------------------------------\n");
  } catch (err) {
    console.error("❌ Catalogue seed failed:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

seedCatalogue();
