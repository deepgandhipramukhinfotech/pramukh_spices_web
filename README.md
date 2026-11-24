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

## Brand assets

- `public/brand/pramukh-logo.svg` - official logo (CorelDRAW export). Its separate
  elements (sunburst ray polygons, oval swoosh, wordmark, tagline) can be inlined
  and animated individually.
- `src/app/icon.svg` - favicon.
- Brand colors are Tailwind tokens in `src/app/globals.css`: `brand-red`, `brand-ink`, `brand-white`.
