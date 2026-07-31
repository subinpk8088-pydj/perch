# Perch — Chairs Built to Be Sat In

A 5-page chair-shop e-commerce site built with React, React Router, Tailwind CSS, Framer Motion, and a Context + localStorage cart.

## Pages

- **Home** (`/`) — hero with a signature "chair assembly" animation (parts fly into place on scroll), category tiles, value strip, bestsellers, testimonial, CTA
- **Shop** (`/shop`) — sidebar category filter, price range slider, sort, product grid
- **Product Detail** (`/product/:slug`) — image gallery, color + variant selection, quantity, add to cart, specifications table, related chairs
- **Cart** (`/cart`) — full cart page with quantity controls and WhatsApp checkout (also available as a slide-out drawer from any page)
- **Contact** (`/contact`) — enquiry form, delivery & support info, map

## Design

Cool, industrial-minimalist palette — paper white, graphite black, steel blue, oak and mustard accents. Unbounded (bold geometric display) + Karla (body) — distinct from soft/gradient themes.

**Signature element:** the `ChairAssembly` SVG animation (`src/components/ChairAssembly.jsx`) — a line-art chair whose backrest, seat, and four legs start scattered and fly into position with a staggered spring, echoing the brand's focus on construction and ergonomics.

## Catalog (12 chairs across 5 categories, in `src/data.js`)

**Office** — Meridian Task Chair, Kessler Executive Chair, Cove Ergonomic Gaming Chair
**Dining** — Drift Dining Chair, Harlow Upholstered Dining Chair, Atlas Bar Stool
**Lounge** — Harbor Lounge Chair, Wells Recliner
**Accent** — Luna Accent Chair, Orbit Swivel Chair
**Outdoor** — Coastline Outdoor Chair, Folded Outdoor Lounger

Each chair includes category, price + compare-at price, material, a `variantLabel` (Size/Configuration/Set/Height) with variant options, 2 colors, a description, and a specifications table (frame, weight capacity, assembly, warranty).

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Before deploying

- Replace `WHATSAPP_NUMBER` in `src/data.js` with the real number (country code, no `+` or spaces).
- Swap the Unsplash placeholder images in `src/data.js` and `src/pages/Home.jsx` for real product photography.
- Update phone/email in `src/pages/Contact.jsx` and social links in `src/components/Footer.jsx`.
- Adjust the free-delivery threshold (currently ₹12,000) in `src/pages/Cart.jsx` and `src/pages/Home.jsx` if needed.
- Cart currently checks out via WhatsApp; swap in a payment gateway (Razorpay/Stripe) if you need in-site checkout.
