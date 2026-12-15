# PixelCraft Digital — Service Price Catalogue Platform

Commercial pricing catalogue, service comparison platform, interactive quote calculator, and quotation request system for **PixelCraft Digital** (Nairobi, Kenya).

## 1. Local Installation & Development

```bash
# Install dependencies
npm install

# Start the development server on port 3000
npm run dev

# Type-check with TypeScript
npm run lint

# Build production bundle to dist/
npm run build
```

## 2. Environment Variables

Copy `.env.example` to `.env` if you want form submissions sent directly via an external Formspree endpoint:

```env
VITE_FORMSPREE_ENDPOINT="https://formspree.io/f/your_form_id"
```

When `VITE_FORMSPREE_ENDPOINT` is not set, all contact and quotation forms transparently compile structured inquiries and launch pre-addressed **WhatsApp (`0740 561 931`)** and **Email (`pxlcraftdigital@gmail.com`)** drafts.

## 3. Configuration-Based Pricing & Contact Management

All pricing data, service limits, international USD tiers, add-ons, and agency contact details are stored centrally in typed configuration files:

- **`src/config/pricingCatalogue.ts`**
  - Update `PRICING_PACKAGES` to modify KES or USD starting prices, add new tiers, edit deliverables, or remove discontinued packages.
  - Update `DOMAIN_PRICING` for indicative `.co.ke`, `.com`, `.org`, and `.africa` rates.
  - Update `ADDON_SERVICES` for modular add-ons and integrations.
  - **Important:** `kes` and `usd` prices are configured independently—never computed via a hardcoded exchange rate.
- **`src/config/siteConfig.ts`**
  - Update `businessName`, `phoneDisplay`, `whatsappRaw`, `email`, `location`, company introduction, and commercial disclosures.

## 4. Deployment

1. Run `npm run build` to generate the optimized static bundle inside `dist/` (including `robots.txt` and `sitemap.xml`).
2. Deploy `dist/` to any modern static host (Vercel, Netlify, Cloudflare Pages, or Nginx) configured with SPA fallback routing to `index.html`.
