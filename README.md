# VS ORGANIC — Pure & Natural Traditional Chekku Oils

Official digital platform for **VS ORGANIC chekku OIL**. Pure, cold-pressed traditional wood chekku oils and organic kitchen essentials supplied directly to households, retail partners & supermarkets across 10 branches in Bengaluru & South India.

## Key Features

- **Pure White Atelier Theme**: Clean, high-legibility `#FFFFFF` design adhering to strict brand guidelines (no divider lines, no emojis, no multicolor tags).
- **Full Bilingual Support**: Real-time language switching between **Tamil (தமிழ்)** and **English** with session persistence and Google Translate cookie integration.
- **Entry Language Modal**: Welcome modal on first visit offering seamless language choice.
- **Product Lineup**:
  - Groundnut Oil (_நிலக்கடலை மரச்செக்கு எண்ணெய்_)
  - Sesame Oil (_எள் மரச்செக்கு எண்ணெய்_)
  - Coconut Oil (_தேங்காய் மரச்செக்கு எண்ணெய்_)
  - Pure Cow Ghee (_தூய பசும் நெய்_)
  - Jaggery Powder (_நாட்டு சர்க்கரை_)
  - Traditional Jaggery (_பாரம்பரிய அச்சு வெல்லம்_)
- **Traditional Extraction Process**: 4 cold-pressing steps at <45°C preserving natural vitamins and aromas.
- **Wholesale B2B Estimator**: Real-time quotation calculator and direct WhatsApp inquiry dispatch.
- **10 Regional Branches**: Bengaluru hubs and regional production centers.
- **Zero Mobile Horizontal Scroll**: 100% responsive, optimized for all mobile viewport widths.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS & CSS Variables
- **Icons**: Handcrafted accessible SVGs

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

## Contact

- **Primary**: +91 9150766377
- **Secondary**: +91 9655336376

## Ordering model

This is a catalogue and enquiry site, not an online checkout. Customers choose a product and pack, then use **Order on WhatsApp** to open a pre-filled enquiry. They must press **Send** in WhatsApp before the business receives it.

The destination number lives in [`lib/whatsapp.ts`](./lib/whatsapp.ts) as `BUSINESS_WHATSAPP_NUMBER`. Update that one value when the business number changes; all shared catalogue, navigation, search, and enquiry links use the same utility.

## Deployment

The application is a static-friendly Next.js App Router site and deploys directly to Vercel, Netlify, or another Node-compatible host.

1. Connect the repository and use `npm run build` as the build command.
2. Set the publish/runtime configuration required by the chosen host for a Next.js application; no application environment variables or secrets are required.
3. Configure SPA fallback only if deploying behind a static host that does not natively support Next.js routes.
4. Before going live, change `metadataBase` in `app/layout.tsx` from `https://vsorganic.in` if the production domain differs.
5. Verify the WhatsApp number in `lib/whatsapp.ts`, product prices, branch details, and legal/policy copy against the business’s current records.
