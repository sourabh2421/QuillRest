# QuillRest 🛏️

**Rest, Redefined.** A premium e-commerce website for sleep products — memory foam pillows, orthopedic cushions, mattress protectors, travel pillows and comforters — with a product catalogue, cart, Razorpay online checkout, WhatsApp ordering, and an admin panel for managing products.

## 🌟 Features

- **Product catalogue** — category pages and product detail pages, served from MongoDB with a built-in static catalogue as fallback when the database is empty/unreachable. Products without a listed price show "Enquire for price".
- **Shopping cart** — add/remove/quantity with a slide-in drawer, persisted in the browser (Zustand).
- **Online checkout (Razorpay)** — real payments via Razorpay Checkout (UPI, cards, netbanking, wallets):
  - Order is created on the server and **re-priced from MongoDB** — client-sent prices are never trusted.
  - Payment is confirmed only after **server-side signature verification** (`/api/checkout/verify-payment`), with a **signed webhook** (`/api/webhooks/razorpay`) as a safety net if the browser closes mid-payment.
  - Orders are persisted in MongoDB with a `created → paid / failed` lifecycle.
  - Processing / success / failure / cancelled states with animation; the cart is only cleared after a verified payment.
  - If Razorpay keys are not configured, checkout says so honestly and offers WhatsApp ordering instead — there is no simulated success.
- **WhatsApp ordering** — one-tap order message with cart contents and delivery details.
- **Admin panel** — JWT-protected login, product create/edit, stock toggle, image uploads via Cloudinary.
- **Animated UI** — GSAP/Framer Motion animations, responsive design, dynamic navbar.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** MongoDB (Mongoose) — products, admins, orders
- **Payments:** Razorpay (REST API + Checkout.js, no SDK dependency)
- **State:** Zustand (persisted cart)
- **Animations:** GSAP, Framer Motion
- **Images:** Cloudinary (admin uploads)
- **Icons:** Lucide React

## 📂 Project Structure

```
quill-rest/
├── src/
│   ├── app/
│   │   ├── about/ shop/ product/ cart/ contact/   # Storefront pages
│   │   ├── checkout/                              # Checkout (Razorpay + WhatsApp)
│   │   ├── admin/                                 # Admin login/dashboard/products
│   │   └── api/
│   │       ├── products/                          # Product CRUD (admin-guarded writes)
│   │       ├── admin/                             # Admin login/logout
│   │       ├── checkout/create-order/             # Server-priced order + Razorpay order
│   │       ├── checkout/verify-payment/           # Signature verification → paid
│   │       └── webhooks/razorpay/                 # Signed payment webhook
│   ├── components/                                # Navbar, cart drawer, cards, admin UI…
│   └── lib/
│       ├── models/        # Product, Admin, Order (Mongoose)
│       ├── products.ts    # Static fallback catalogue
│       ├── db-products.ts # DB-first product fetching with static fallback
│       ├── cart-store.ts  # Zustand cart
│       ├── checkout-pricing.ts  # Server-side re-pricing + shipping/tax rule
│       ├── razorpay.ts    # Razorpay API + HMAC verification (server-only)
│       ├── auth.ts        # Admin JWT session
│       └── mongodb.ts     # Cached Mongoose connection
├── scripts/               # seed-admin.ts, seed-catalogue.ts
└── public/images/         # Product and category images
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- A MongoDB database (e.g. MongoDB Atlas)
- A Razorpay account for online payments (test keys are enough to try it)

### Installation

```bash
git clone https://github.com/sourabh2421/QuillRest.git
cd QuillRest
npm install
cp .env.example .env.local   # then fill in real values (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

See [`.env.example`](.env.example) for the full list. In short:

| Variable | Required for |
|---|---|
| `MONGODB_URI` | Products, admin, orders |
| `JWT_SECRET` | Admin login sessions |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Online payments |
| `RAZORPAY_WEBHOOK_SECRET` | Payment webhook verification |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | Admin image uploads |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp order number (placeholder until set) |

Set these in `.env.local` locally and in your deploy platform's environment settings in production. **Never commit real values or share secrets in chat.**

### Seeding

```bash
npx tsx scripts/seed-admin.ts       # create the admin user
npx tsx scripts/seed-catalogue.ts   # load priced products into MongoDB
```

> **Online payment needs priced products in MongoDB.** Checkout re-prices every item from the database, so an item that only exists in the static fallback catalogue (or has no price) cannot be paid for online — the customer is told so and offered WhatsApp ordering. Seed the catalogue or add products in the admin panel, and confirm the prices are the ones you want to charge.

## 💳 Payment setup (Razorpay)

1. In the [Razorpay Dashboard](https://dashboard.razorpay.com), go to **Settings → API Keys** and generate keys. Use **test keys** (`rzp_test_…`) first.
2. Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in your deploy environment (e.g. Vercel → Project → Settings → Environment Variables), then redeploy. The secret is only ever read on the server.
3. Register the webhook: **Settings → Webhooks → Add New Webhook**
   - URL: `https://<your-domain>/api/webhooks/razorpay`
   - Events: `payment.captured`, `payment.failed`, `order.paid`
   - Choose a secret and set the same value as `RAZORPAY_WEBHOOK_SECRET` in the deploy environment.
4. Test end-to-end with Razorpay test keys (e.g. UPI `success@razorpay`, or a test card) and confirm the order flips to `paid` in MongoDB — including once with the browser closed right after paying, to prove the webhook path.
5. When ready, complete Razorpay KYC, swap in **live keys** in the deploy environment, re-register the webhook secret if it changes, and redeploy.

### Shipping & tax rule (confirm before going live)

The cart originally had no shipping/tax logic (delivery was "confirmed during order verification"). For online payment a single payable total is required, so currently: **shipping is ₹0 (included) and product prices are treated as tax-inclusive** — total = sum of database prices × quantities. The rule lives in one place, `src/lib/checkout-pricing.ts` (`SHIPPING_FEE_INR`, `TAX_RATE`); change it there once the real shipping/GST rule is decided.

## 📦 Product Categories

- Memory Foam Pillows
- Orthopedic Cushions
- Travel Neck Pillows
- Kids Pillows
- Mattress Protectors
- Car Headrest & Backrest
- Comforters, Dohar & Bags

## 🌐 Deployment

Standard Next.js app — deploy on Vercel (recommended), Netlify, Railway, or any Node.js host. Remember to set all environment variables above in the deploy platform and register the Razorpay webhook against the production domain.

## 📝 Known gaps

- No customer accounts/order history page yet (orders are stored server-side; fulfilment is manual).
- No automated tests yet.
- Contact form does not send anywhere yet.
- WhatsApp number is a placeholder until `NEXT_PUBLIC_WHATSAPP_NUMBER` is set.

## 👨‍💻 Author

Built by [Sourabh Singh](https://github.com/sourabh2421) — premium sleep products, sourced from the Happinzo line.
