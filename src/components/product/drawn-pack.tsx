import type { Product } from "@/data/products";
import { packNames } from "@/data/pack-names";

/*
 * Placeholder pack for products without real artwork yet.
 *
 * The pouch image (public/products/<slug>/placeholder.webp) is the real
 * Pramukh 1 KG pouch recoloured to the product, made by
 * scripts/generate-placeholder-packs.py. The name lines and net quantity are
 * printed here as SVG text, so Hindi is shaped correctly by the browser.
 * Replace with the real pack mockup (product.images) once the artwork exists.
 */

const W = 1000;
const H = 1407; // 995:1400 frame used by every pack on the site
const TITLE_MAX = 690;

const CONDENSED = "var(--font-oswald), 'Arial Narrow', sans-serif";
const SANS = "var(--font-inter), 'Segoe UI', Arial, sans-serif";
const DEVANAGARI = "var(--font-deva), 'Nirmala UI', 'Mangal', sans-serif";

const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function ozLb(size: string) {
  const [q, unit] = size.split(" ");
  const g = Number(q) * (unit === "kg" ? 1000 : 1);
  return `${(g / 28.3495).toFixed(2)} Oz/${(g / 453.592).toFixed(2)} Lb`;
}

/** Squeeze text into `max` width only when it would not fit (estimated). */
const fit = (text: string, size: number, perChar: number, max: number) =>
  text.length * size * perChar > max ? { textLength: max, lengthAdjust: "spacingAndGlyphs" as const } : {};

export function DrawnPack({ product, className = "" }: { product: Product; className?: string }) {
  const title = product.name.replace(/[()]/g, "").toUpperCase();
  const [hindi, french] = packNames[product.slug] ?? ["", ""];
  const ink = luminance(product.swatch) > 0.28 ? "#1d1d1b" : "#ffffff";
  const size = product.sizes[product.sizes.length - 1];
  const [qty, unit] = size.split(" ");
  const titleSize = title.length > 26 ? 56 : title.length > 20 ? 64 : 74;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Pramukh ${product.name} pack (representative image)`}
      className={`h-full w-auto shrink-0 drop-shadow-[0_18px_24px_rgb(60_20_10/0.25)] ${className}`}
    >
      <image href={`/products/${product.slug}/placeholder.webp`} width={W} height={H} />

      <text
        x={W / 2}
        y={566}
        textAnchor="middle"
        fill={ink}
        fontSize={titleSize}
        style={{ fontFamily: CONDENSED, fontWeight: 700 }}
        {...fit(title, titleSize, 0.44, TITLE_MAX)}
      >
        {title}
      </text>

      {(hindi || french) && (
        <text x={W / 2} y={620} textAnchor="middle" fill={ink} fontSize={32} {...fit(`${hindi} | ${french}`, 32, 0.42, 720)}>
          <tspan lang="hi" style={{ fontFamily: DEVANAGARI, fontWeight: 700 }}>
            {hindi}
          </tspan>
          <tspan dx={10} style={{ fontFamily: SANS, fontWeight: 400 }}>
            |
          </tspan>
          <tspan dx={10} lang="fr" style={{ fontFamily: CONDENSED, fontWeight: 600 }}>
            {french}
          </tspan>
        </text>
      )}

      <g fill="#ffffff" textAnchor="end" style={{ fontFamily: SANS }}>
        <text x={893} y={1140} fontSize={22} style={{ fontWeight: 500, letterSpacing: "1px" }}>
          NET QUANTITY
        </text>
        <text x={893} y={1232} style={{ fontWeight: 700 }}>
          <tspan fontSize={92}>{qty}</tspan>
          <tspan fontSize={64}>{unit}</tspan>
        </text>
        <text x={893} y={1262} fontSize={19}>
          {ozLb(size)}
        </text>
      </g>
    </svg>
  );
}
