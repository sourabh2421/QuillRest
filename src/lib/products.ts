export interface Product {
  _id?: string;
  slug: string;
  name: string;
  categorySlug: string;
  category?: string;
  description: string;
  sizes?: string[];
  colors?: string[];
  price: number | null; // Keep null as per PRD for "Enquire for price" if unavailable
  originalPrice?: number;
  discountPercent?: number;
  image: string;
  images?: string[];
  bestseller?: boolean;
  featured?: boolean;
  inStock?: boolean;
  features?: string[];
  concerns?: string[];
  rating?: {
    score: number;
    count: number;
  };
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  startingPrice?: number;
}

export const categories: Category[] = [
  {
    slug: "mattress-protectors",
    name: "Mattress Protectors",
    description: "Waterproof, breathable terry cotton mattress protectors that safeguard your mattress against spills, dust mites, and allergens.",
    image: "/images/categories/mattress-protectors.jpg",
    startingPrice: 1299,
  },
  {
    slug: "travel-neck-pillows",
    name: "Travel Neck Pillows",
    description: "Premium memory foam travel neck pillows designed to support your neck and head during long commutes or flights.",
    image: "/images/categories/travel-neck-pillows.jpg",
    startingPrice: 899,
  },
  {
    slug: "memory-foam-pillows",
    name: "Memory Foam Pillows",
    description: "Ergonomically contoured head and neck support pillows designed to optimize your sleeping posture and reduce pain.",
    image: "/images/categories/memory-foam-pillows.jpg",
    startingPrice: 1399,
  },
  {
    slug: "kids-pillows",
    name: "Kids Pillows",
    description: "Playful, safe, and contoured memory foam pillows sized perfectly for kids to support healthy spinal alignment.",
    image: "/images/categories/kids-pillows.jpg",
    startingPrice: 799,
  },
  {
    slug: "car-headrest-backrest",
    name: "Car Headrest & Backrest",
    description: "Orthopedic memory foam support cushions for car seats to ease back fatigue and neck tension on long drives.",
    image: "/images/categories/car-headrest-backrest.jpg",
    startingPrice: 849,
  },
  {
    slug: "orthopedic-cushions",
    name: "Orthopedic Cushions",
    description: "Specialized pressure-relief cushions, including coccyx, donut, and chair backrests, designed for ultimate comfort and ergonomics.",
    image: "/images/categories/orthopedic-cushions.jpg",
    startingPrice: 1199,
  },
  {
    slug: "comforters-dohar-bags",
    name: "Comforters, Dohars & Bags",
    description: "Cozy reversible comforters, traditional cotton dohars, and premium eco-friendly canvas, jute, and gifting bags.",
    image: "/images/categories/comforters-dohar-bags.jpg",
    startingPrice: 999,
  },
];

export const products: Product[] = [
  // 1. Mattress Protectors
  {
    slug: "waterproof-mattress-protector",
    name: "Waterproof Mattress Protector/Cover",
    categorySlug: "mattress-protectors",
    description: "Protect your mattress from liquids, dust, and stains with our premium waterproof mattress protector. Made of soft terry cotton top with a TPU backing, it offers silent and breathable protection without altering the feel of your mattress.",
    sizes: [
      "Double Bed — 72x72 in",
      "Double Bed — 72x75 in",
      "Double Bed — 72x78 in",
      "Single Bed — 36x72 in",
      "Single Bed — 36x75 in",
      "Single Bed — 36x78 in"
    ],
    colors: ["Red", "White", "Gold", "Grey", "Black"],
    price: 1299,
    originalPrice: 1599,
    discountPercent: 18,
    bestseller: true,
    rating: { score: 4.9, count: 582 },
    image: "/images/products/waterproof-mattress-protector.jpg",
  },

  // 2. Travel Neck Pillows
  {
    slug: "c-shape-travel-pillow",
    name: "C-Shape Travel Neck Pillow",
    categorySlug: "travel-neck-pillows",
    description: "Ergonomically engineered memory foam C-shape neck pillow that wraps snugly around your neck to prevent head swaying and stiffness.",
    sizes: ["12x12x3.5 in"],
    colors: ["Blue", "Tan", "Grey", "Black", "Red", "Green", "Pink", "Olive"],
    price: 949,
    originalPrice: 1199,
    discountPercent: 20,
    bestseller: true,
    rating: { score: 4.8, count: 215 },
    image: "/images/products/c-shape-travel-pillow.jpg",
  },
  {
    slug: "u-shape-travel-pillow",
    name: "U-Shape Travel Neck Pillow",
    categorySlug: "travel-neck-pillows",
    description: "Classic U-shape memory foam neck pillow providing 360-degree support for your head, neck, and chin, helping you sleep soundly in any seat.",
    sizes: ["12x12x3.5 in"],
    colors: ["Blue", "Tan", "Grey", "Black", "Red", "Green", "Pink", "Olive"],
    price: 899,
    originalPrice: 1099,
    discountPercent: 18,
    bestseller: true,
    rating: { score: 4.7, count: 320 },
    image: "/images/products/u-shape-travel-pillow.jpg",
  },
  {
    slug: "zig-zag-travel-pillow",
    name: "Zig-Zag Travel Neck Pillow",
    categorySlug: "travel-neck-pillows",
    description: "Innovative Zig-Zag contoured memory foam travel pillow that locks your neck into a strain-free posture, perfect for flights and road trips.",
    sizes: ["12x12x3.5 in"],
    colors: ["Blue", "Tan", "Grey", "Black", "Red", "Green", "Pink", "Olive"],
    price: null,
    image: "/images/products/zig-zag-travel-pillow.jpg",
  },
  {
    slug: "high-neck-travel-pillow",
    name: "High Neck Travel Pillow",
    categorySlug: "travel-neck-pillows",
    description: "Extra-tall support pillow designed specifically for individuals seeking higher neck elevation and rigid postural comfort during long journeys.",
    sizes: ["12x12x3.5 in"],
    colors: ["Blue", "Tan", "Grey", "Black", "Red", "Green", "Pink", "Olive"],
    price: null,
    image: "/images/products/high-neck-travel-pillow.jpg",
  },
  {
    slug: "neck-pillow-with-eye-mask",
    name: "Neck Pillow with Eye Mask",
    categorySlug: "travel-neck-pillows",
    description: "The ultimate travel sleep set featuring our premium memory foam neck pillow paired with a matching blackout eye mask for deep relaxation.",
    sizes: ["12x12x3.5 in"],
    colors: ["Blue", "Tan", "Grey", "Black", "Red", "Green", "Pink", "Olive"],
    price: null,
    image: "/images/products/neck-pillow-with-eye-mask.jpg",
  },

  // 3. Memory Foam Pillows (Head & Neck)
  {
    slug: "regular-memory-foam-pillow",
    name: "Regular Memory Foam Pillow",
    categorySlug: "memory-foam-pillows",
    description: "A classic rectangular memory foam pillow that contours dynamically to your head, relieving pressure points for a restful night.",
    sizes: ["Small (22x14.25x4.5 in)", "Medium (22x15x4.5 in)", "Large (24x15x4.5 in)"],
    price: null,
    image: "/images/products/regular-memory-foam-pillow.jpg",
  },
  {
    slug: "contour-memory-foam-pillow",
    name: "Contour Memory Foam Pillow",
    categorySlug: "memory-foam-pillows",
    description: "Dual-height contoured memory foam pillow. Supports the natural curve of your neck to maintain perfect cervical alignment.",
    sizes: ["Small (21x13.75x3.75 in)", "Medium (23.75x14.75x4.5 in)", "Large (24x17.25x3.75 in)"],
    price: 1499,
    originalPrice: 1899,
    discountPercent: 21,
    bestseller: true,
    rating: { score: 4.8, count: 477 },
    image: "/images/products/contour-memory-foam-pillow.jpg",
  },
  {
    slug: "cervical-memory-foam-pillow",
    name: "Cervical Memory Foam Pillow",
    categorySlug: "memory-foam-pillows",
    description: "Specially designed for side and back sleepers with chronic neck pain, this cervical pillow cradles your head and keeps the neck stress-free.",
    sizes: ["Small (21x13.75x3.75 in)", "Medium (23.75x14.75x4.5 in)", "Large (24x17.25x3.75 in)"],
    price: null,
    image: "/images/products/cervical-memory-foam-pillow.jpg",
  },
  {
    slug: "super-soft-latex-feel-pillow",
    name: "Super Soft Latex Feel Pillow",
    categorySlug: "memory-foam-pillows",
    description: "Get the best of both worlds: the plush bounce of natural latex combined with the pressure-relieving support of high-density memory foam.",
    sizes: ["Small (21x13.75x3.75 in)", "Medium (23.75x14.75x4.5 in)", "Large (24x17.25x3.75 in)"],
    price: null,
    image: "/images/products/super-soft-latex-feel-pillow.jpg",
  },
  {
    slug: "memory-foam-anti-snore-pillow",
    name: "Memory Foam Anti Snore Pillow",
    categorySlug: "memory-foam-pillows",
    description: "Features a central head cradle and raised sides to keep airways clear and open, significantly reducing snoring and improving sleep quality.",
    sizes: ["Medium (23.75x14.75x4.5 in)", "Large (24x17.25x3.75 in)"],
    price: null,
    image: "/images/products/memory-foam-anti-snore-pillow.jpg",
  },
  {
    slug: "memory-foam-thin-pillow",
    name: "Memory Foam Thin Pillow",
    categorySlug: "memory-foam-pillows",
    description: "An ultra-low profile memory foam pillow designed specifically for stomach sleepers and low-loft enthusiasts.",
    sizes: ["One Size (24.5x15.5x4.75 in)"],
    price: null,
    image: "/images/products/memory-foam-thin-pillow.jpg",
  },
  {
    slug: "cervical-butterfly-pillow",
    name: "Cervical Butterfly Pillow",
    categorySlug: "memory-foam-pillows",
    description: "Butterfly-shaped contour design with side wings to accommodate arm placement, reducing shoulder compression during side sleeping.",
    sizes: ["Medium (23.75x14.75x4.5 in)", "Large (24x17.25x3.75 in)"],
    price: null,
    image: "/images/products/cervical-butterfly-pillow.jpg",
  },
  {
    slug: "ventilated-pillow",
    name: "Ventilated Memory Foam Pillow",
    categorySlug: "memory-foam-pillows",
    description: "Engineered with air-flow holes that promote ventilation, keeping the pillow cool and dry throughout the night.",
    sizes: ["Medium (23.75x15x4.5 in)", "Large (24x17.25x3.75 in)"],
    price: null,
    image: "/images/products/ventilated-pillow.jpg",
  },
  {
    slug: "ventilated-curve-pillow",
    name: "Ventilated Curve Pillow",
    categorySlug: "memory-foam-pillows",
    description: "A curved, ventilated memory foam pillow that flows around the shoulders, ideal for restless sleepers who shift positions often.",
    sizes: ["One Size (26x15.5x4.5 in)"],
    price: null,
    image: "/images/products/ventilated-curve-pillow.jpg",
  },
  {
    slug: "curve-cervical-pillow",
    name: "Curve Cervical Pillow",
    categorySlug: "memory-foam-pillows",
    description: "Combines a curved shoulder recess with orthopedic cervical support for optimal head, neck, and shoulder alignment.",
    sizes: ["One Size (26x15.5x4.5 in)"],
    price: null,
    image: "/images/products/curve-cervical-pillow.jpg",
  },

  // 4. Kids Pillows
  {
    slug: "kids-contour-pillow",
    name: "Kids Contour Pillow",
    categorySlug: "kids-pillows",
    description: "A gently sloped contour pillow made of hypoallergenic memory foam, sized perfectly to support young necks and heads.",
    sizes: ["18.25x10.75x3 in"],
    price: 799,
    originalPrice: 999,
    discountPercent: 20,
    bestseller: true,
    rating: { score: 4.8, count: 142 },
    image: "/images/products/kids-contour-pillow.jpg",
  },
  {
    slug: "d-shape-pillow",
    name: "D-Shape Pillow",
    categorySlug: "kids-pillows",
    description: "Versatile D-shaped pillow that serves as a neck roll, lumbar support, or under-knee support for children and toddlers.",
    sizes: ["11.25x11.25x1.75 in"],
    price: null,
    image: "/images/products/d-shape-pillow.jpg",
  },
  {
    slug: "cat-face-pillow",
    name: "Cat Face Pillow",
    categorySlug: "kids-pillows",
    description: "Adorable cat-shaped memory foam pillow that kids love. Provides light, comfortable support with a fun, friendly aesthetic.",
    sizes: ["10x8x1.75 in"],
    price: null,
    image: "/images/products/cat-face-pillow.jpg",
  },
  {
    slug: "kids-sleeping-pillow",
    name: "Kids Slipping Pillow",
    categorySlug: "kids-pillows",
    description: "Soft memory foam sleeping pillow with a breathable cover, designed specifically to prevent kids from slipping off during sleep.",
    sizes: ["18x11x4 in"],
    price: null,
    image: "/images/products/kids-sleeping-pillow.jpg",
  },

  // 5. Car Headrest & Backrest
  {
    slug: "bone-shape-car-headrest",
    name: "Bone Shape Car Headrest",
    categorySlug: "car-headrest-backrest",
    description: "Classic bone-shaped memory foam neck support cushion that fits perfectly in the gap between your neck and the car seat.",
    sizes: ["10x4x4 in"],
    price: null,
    image: "/images/products/bone-shape-car-headrest.jpg",
  },
  {
    slug: "dextra-shape-car-cushion",
    name: "Dextra Shape Car Cushion",
    categorySlug: "car-headrest-backrest",
    description: "Unique ergonomic contour shape that supports your neck and upper spine, reducing driving fatigue during traffic or roadtrips.",
    sizes: ["11x8x4.5 in"],
    price: null,
    image: "/images/products/dextra-shape-car-cushion.jpg",
  },
  {
    slug: "slim-backrest-car-lumbar",
    name: "Slim Backrest Car Lumbar Support",
    categorySlug: "car-headrest-backrest",
    description: "A low-profile backrest cushion that fits snugly into car seats to support your lower back without pushing you too far forward.",
    sizes: ["17.5x15.5x2.25 in"],
    price: null,
    image: "/images/products/slim-backrest-car-lumbar.jpg",
  },
  {
    slug: "bolt-shape-car-cushion",
    name: "Bolt Shape Car Cushion",
    categorySlug: "car-headrest-backrest",
    description: "Compact memory foam bolt-shaped roll designed for target neck or lumbar support in passenger seats.",
    sizes: ["10x4x4 in"],
    price: null,
    image: "/images/products/bolt-shape-car-cushion.jpg",
  },
  {
    slug: "long-car-headrest",
    name: "Long Car Headrest Cushion",
    categorySlug: "car-headrest-backrest",
    description: "Extended-length memory foam neck cushion providing lateral support, preventing neck strain during sharp turns and bumpy rides.",
    sizes: ["14x7.5x4.25 in"],
    price: null,
    image: "/images/products/long-car-headrest.jpg",
  },
  {
    slug: "small-car-headrest",
    name: "Small Car Headrest Cushion",
    categorySlug: "car-headrest-backrest",
    description: "Minimalist, compact memory foam headrest that clips onto any car seat. Offers firm, localized cervical support.",
    sizes: ["11.25x7.75x4.25 in"],
    price: 849,
    originalPrice: 999,
    discountPercent: 15,
    bestseller: true,
    rating: { score: 4.6, count: 268 },
    image: "/images/products/small-car-headrest.jpg",
  },

  // 6. Orthopedic Cushions
  {
    slug: "donut-pillow",
    name: "Donut Pillow",
    categorySlug: "orthopedic-cushions",
    description: "Premium donut-ring cushion designed to relieve pressure on the tailbone, coccyx, and lower back. Excellent for postpartum recovery or long sit-in hours.",
    sizes: ["80x14x2.5 in"],
    price: 1199,
    originalPrice: 1399,
    discountPercent: 14,
    bestseller: true,
    rating: { score: 4.9, count: 189 },
    image: "/images/products/donut-pillow.jpg",
  },
  {
    slug: "ultra-slim-chair-backrest",
    name: "Ultra Slim Chair Backrest",
    categorySlug: "orthopedic-cushions",
    description: "An ultra-slim posture-correcting memory foam backrest for office chairs, providing support without bulky adjustments.",
    sizes: ["One Size"],
    price: null,
    image: "/images/products/ultra-slim-chair-backrest.jpg",
  },
  {
    slug: "coccyx-cushion-double-hole",
    name: "COCCYX Cushion (Double Hole)",
    categorySlug: "orthopedic-cushions",
    description: "Advanced dual-hole cut-out memory foam seat cushion that maximizes tailbone pressure relief, improves posture, and prevents numbness.",
    sizes: ["One Size"],
    price: 1399,
    originalPrice: 1699,
    discountPercent: 17,
    bestseller: true,
    rating: { score: 4.9, count: 512 },
    image: "/images/products/coccyx-cushion-double-hole.jpg",
  },
  {
    slug: "coccyx-cushion-u-shape",
    name: "COCCYX Cushion (U-Shape/Key Hole)",
    categorySlug: "orthopedic-cushions",
    description: "Ergonomic U-shape coccyx cut-out cushion that floats your tailbone above hard seating surfaces, relieving sciatica and back tension.",
    sizes: ["One Size"],
    price: null,
    image: "/images/products/coccyx-cushion-u-shape.jpg",
  },
  {
    slug: "knee-support-cushion-for-chairs",
    name: "Knee Support Cushion for Chairs",
    categorySlug: "orthopedic-cushions",
    description: "Specially designed comfort pad that straps onto chair seats to provide under-knee support and improve circulatory flow.",
    sizes: ["One Size"],
    price: null,
    image: "/images/products/knee-support-cushion-for-chairs.jpg",
  },
  {
    slug: "orthopedic-wedge-pillow",
    name: "Wedge Pillow",
    categorySlug: "orthopedic-cushions",
    description: "Sloped orthopedic wedge cushion. Can be used for legs elevation or back reclining, easing acid reflux, snoring, and back pain.",
    sizes: ["One Size"],
    price: null,
    image: "/images/products/orthopedic-wedge-pillow.jpg",
  },

  // 7. Comforters, Dohar & Bags
  {
    slug: "comforter-reversible-200-gsm",
    name: "Comforter Reversible (200 GSM)",
    categorySlug: "comforters-dohar-bags",
    description: "Lightweight, reversible all-season comforter packed with 200 GSM hollow siliconized microfiber, wrapped in a super-soft peach finished cover.",
    sizes: ["Double Bed (220x230 cm)"],
    price: null,
    image: "/images/products/comforter-reversible-200-gsm.jpg",
  },
  {
    slug: "comforter-heavy-400-gsm",
    name: "Comforter (400 GSM)",
    categorySlug: "comforters-dohar-bags",
    description: "Ultra-cozy and thick comforter with 400 GSM filling, designed to keep you comfortably warm during chilly winter nights.",
    sizes: ["Double Bed (220x230 cm)"],
    price: null,
    image: "/images/products/comforter-heavy-400-gsm.jpg",
  },
  {
    slug: "traditional-cotton-dohar",
    name: "Dohar",
    categorySlug: "comforters-dohar-bags",
    description: "Traditional light cotton dohar made with 3 layers of soft mulmul fabric, perfect for summer nights and AC-cooled rooms.",
    sizes: ["220x230 cm"],
    price: null,
    image: "/images/products/traditional-cotton-dohar.jpg",
  },
  {
    slug: "heavy-duty-bin-bag-24l",
    name: "Bin Bag (24L)",
    categorySlug: "comforters-dohar-bags",
    description: "Pack of durable, tear-resistant, leak-proof kitchen and office bin bags with a capacity of 24 liters.",
    sizes: ["24L"],
    price: null,
    image: "/images/products/heavy-duty-bin-bag-24l.jpg",
  },
  {
    slug: "pvc-gifting-bag",
    name: "PVC Gifting Bags",
    categorySlug: "comforters-dohar-bags",
    description: "Transparent, premium-quality PVC gifting bags with durable zippers and handles, ideal for packaging bedding and luxury gifts.",
    sizes: ["Standard"],
    price: null,
    image: "/images/products/pvc-gifting-bag.jpg",
  },
  {
    slug: "eco-jute-bag",
    name: "Jute Bags ('Say No to Plastic Bags')",
    categorySlug: "comforters-dohar-bags",
    description: "Reusable, extremely strong, and highly eco-friendly jute shopping bags with padded handles and spacious interiors.",
    sizes: ["Standard"],
    price: null,
    image: "/images/products/eco-jute-bag.jpg",
  },
  {
    slug: "canvas-tote-bag",
    name: "Canvas Bags",
    categorySlug: "comforters-dohar-bags",
    description: "Premium heavy-weight cotton canvas bags, durable enough for everyday groceries, books, and casual travel.",
    sizes: ["Standard"],
    price: null,
    image: "/images/products/canvas-tote-bag.jpg",
  },
];
