# MR.TRENDY Website

Modern, fast, youth-centric landing site for MR.TRENDY. Built with Next.js App Router, Tailwind CSS, next-themes, and Framer Motion. Redirects users to Flipkart listings.

## Tech
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- next-themes (theme toggle)
- Framer Motion
- lucide-react icons

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment
- Vercel recommended. Connect the repo and deploy with defaults.
- Netlify: build command `npm run build`, publish directory `.next`.

## SEO
- Configured via `src/app/layout.tsx` metadata.
- JSON-LD organization schema via `src/lib/seo.ts`.

## Customization
- Update Flipkart links in `src/app/page.tsx`.
- Adjust brand colors in components and gradients.
- Replace `public/og.jpg` and `public/favicon.ico`.
- Save your header logo image as `public/logo.png` (used in the header).

### Designs in Collections
- Place images under `public/designs/men`, `public/designs/women`, `public/designs/offers`.
- The Collections cards on the home page will auto-show thumbnails from these folders.

## License
Proprietary. © MR.TRENDY.
