# RD Ethnic Wear — Digital Business Profile

A luxury one-page digital business profile for **RD Ethnic Wear** (Estd. 2015 — *Tradition Woven in Elegance*), designed for visiting-card QR visitors to explore saree collections and connect directly via WhatsApp.

## Tech Stack

- **React 19 + Vite** (JavaScript)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (icons)
- **Motion** (selective, reduced-motion-friendly transitions)

## Easy Catalogue & Business Maintenance

All business information and product catalogues are centralised in `src/data/`:

- `src/data/business.js` — Brand details, WhatsApp number (`whatsappNumber` in international format without `+`, e.g. `919876543210`), phone number, Instagram URL, address, and Google Maps URL.
- `src/data/collections.js` — Saree collection categories, descriptions, and image paths.
- `src/data/products.js` — Featured saree entries (`id`, `name`, `category`, `price`, `fabric`, `availability`, `image`, `description`).
- `src/data/gallery.js` — Visual showcase images for the gallery & lightbox.

Place new photographs in `public/images/products/`, `public/images/collections/`, or `public/images/gallery/` (WebP recommended).

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

Deploy directly to **Vercel** (root directory: `rd-ethnic-wear-business-profile`, build command: `npm run build`, output directory: `dist`). Generate the visiting-card QR code only from the final verified production URL.
