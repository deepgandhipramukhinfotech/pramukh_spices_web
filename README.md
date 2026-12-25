# Pramukh Spices

Website for Pramukh Spices - *Quality Means Everything*.

Stack: Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4, TypeScript.

## Scripts

```bash
npm run dev    # start dev server at http://localhost:3000
npm run build  # production build
npm run start  # serve production build
npm run lint   # eslint
```

## Share previews

Every page has its own Open Graph image in `public/og/`, set through `pageMetadata()` in `src/lib/seo.ts`.
After adding or renaming a product, recipe or article, render the images again:

```bash
npm i --no-save puppeteer-core
node scripts/og-images/render.mjs
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain when building, so the image links in the previews work.

## Brand assets

- `public/brand/pramukh-logo.svg` - official logo (CorelDRAW export). Its separate
  elements (sunburst ray polygons, oval swoosh, wordmark, tagline) can be inlined
  and animated individually.
- `src/app/icon.svg` - favicon.
- Brand colors are Tailwind tokens in `src/app/globals.css`: `brand-red`, `brand-ink`, `brand-white`.
