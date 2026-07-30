# QuillRest 🛏️

**Rest, Redefined.** A premium e-commerce website for sleep products including memory foam pillows, orthopedic cushions, and mattress protectors.

## 🌟 Features

- **Modern UI/UX** - Clean, elegant design with smooth animations
- **Responsive Design** - Fully responsive across all devices
- **Dynamic Navbar** - Shrinks and becomes transparent on scroll
- **Product Catalog** - Multiple categories with detailed product pages
- **Shopping Cart** - Full cart functionality with Zustand state management
- **Smooth Animations** - GSAP-powered animations throughout
- **Contact Form** - Integrated contact page
- **WhatsApp Integration** - Direct enquiry via WhatsApp

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** GSAP (GreenSock)
- **State Management:** Zustand
- **Icons:** Lucide React

## 📂 Project Structure

```
quill-rest/
├── src/
│   ├── app/
│   │   ├── about/          # About page
│   │   ├── shop/           # Shop and category pages
│   │   ├── product/        # Individual product pages
│   │   ├── cart/           # Shopping cart page
│   │   ├── checkout/       # Checkout page
│   │   └── contact/        # Contact page
│   ├── components/
│   │   ├── Navbar.tsx      # Navigation with scroll effect
│   │   ├── Hero.tsx        # Hero section with animations
│   │   ├── ProductCard.tsx # Product display cards
│   │   ├── CartDrawer.tsx  # Slide-in cart
│   │   └── ...
│   └── lib/
│       ├── products.ts     # Product data
│       ├── cart-store.ts   # Cart state management
│       └── gsap-config.ts  # GSAP configuration
└── public/
    └── images/             # Product and category images
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/QuillRest.git
cd QuillRest
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Product Categories

- Memory Foam Pillows
- Orthopedic Cushions
- Travel Neck Pillows
- Kids Pillows
- Mattress Protectors
- Car Headrest & Backrest
- Comforters, Dohar & Bags

## 🎨 Key Components

### Navbar
- Shrinks on scroll for better UX
- Transparent background effect when scrolled
- Mobile-responsive with drawer menu

### Hero Section
- GSAP entrance animations
- Floating product showcase
- Call-to-action buttons

### Shopping Cart
- Add/remove products
- Quantity management
- Persistent state with Zustand
- Slide-in drawer interface

## 📱 Pages

- **Home** - Hero section and featured products
- **Shop** - Product grid with category filters
- **Product Details** - Individual product information
- **About** - Company information
- **Contact** - Contact form and information
- **Cart** - Shopping cart review
- **Checkout** - Order placement (frontend only)

## 🔧 Configuration

### GSAP Setup
GSAP is configured in `src/lib/gsap-config.ts` with ScrollTrigger plugin.

### Products Data
All product information is stored in `src/lib/products.ts` and can be easily modified.

### Tailwind Config
Custom colors and theme settings are in `tailwind.config.ts`.

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

This is a standard Next.js app and can be deployed on:
- Netlify
- Railway
- Cloudflare Pages
- Any Node.js hosting platform

## 📝 Note

This is a **frontend-only** project. For a production e-commerce site, you'll need to add:
- Backend API for products
- Payment gateway integration
- User authentication
- Order management system
- Database integration

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for premium sleep products

---

**Sourced from Happinzo Line** - Experience premium ergonomic memory foam pillows, orthopedic cushions, and terry cotton waterproof mattress protectors crafted for ultimate support.
