"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { PACK_SIZE } from "@/lib/media";
import { IllustrationChip, PackVisual } from "./pack-visual";

const ZOOM = 2.6;

type View = { key: string; label: string; src: string; w: number; h: number };

/**
 * Product images with in-place hover zoom: the picture magnifies under the
 * cursor and follows it, so shoppers can read the pack up close.
 * On touch screens, tap to zoom and tap again to reset.
 */
export function ProductGallery({ product }: { product: Product }) {
  const views: View[] = product.images
    ? [
        { key: "front", label: "Front", src: product.images.front, w: PACK_SIZE.width, h: PACK_SIZE.height },
        ...(product.gallery ?? []).map((g) => ({ key: g.src, label: g.label, src: g.src, w: 1200, h: 1200 })),
        { key: "back", label: "Back", src: product.images.back, w: PACK_SIZE.width, h: PACK_SIZE.height },
        { key: "nutrition", label: "Nutrition facts", src: product.images.nutrition, w: 1600, h: 1600 },
      ]
    : [];
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const frame = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);

  // Keep the chosen thumbnail in view inside the scrolling rail.
  useEffect(() => {
    // Scrolls the rail only, never the page.
    const r = rail.current;
    const el = r?.children[active] as HTMLElement | undefined;
    if (!r || !el) return;
    const vertical = r.scrollHeight > r.clientHeight;
    r.scrollTo({
      [vertical ? "top" : "left"]: vertical
        ? el.offsetTop - r.offsetTop - (r.clientHeight - el.offsetHeight) / 2
        : el.offsetLeft - r.offsetLeft - (r.clientWidth - el.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const show = (i: number) => {
    setActive((i + views.length) % views.length);
    setZoomed(false);
  };

  const track = (clientX: number, clientY: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    const x = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - r.top) / r.height) * 100));
    setOrigin(`${x}% ${y}%`);
  };

  const zoomHandlers = {
    onMouseEnter: (e: React.MouseEvent) => {
      track(e.clientX, e.clientY);
      setZoomed(true);
    },
    onMouseMove: (e: React.MouseEvent) => track(e.clientX, e.clientY),
    onMouseLeave: () => setZoomed(false),
    onTouchStart: (e: React.TouchEvent) => {
      const t = e.touches[0];
      track(t.clientX, t.clientY);
      setZoomed((z) => !z);
    },
    onTouchMove: (e: React.TouchEvent) => {
      const t = e.touches[0];
      track(t.clientX, t.clientY);
    },
  };
  const zoomStyle = { transformOrigin: origin, transform: zoomed ? `scale(${ZOOM})` : "scale(1)" };
  const hint = (
    <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-brand-ink/75 px-3 py-1 text-xs text-white">
      {zoomed ? "Move to explore" : "Hover or tap to zoom"}
    </p>
  );

  if (!views.length) {
    return (
      <figure>
        <div className="relative">
          <div
            ref={frame}
            className={`flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border border-line bg-white p-12 ${
              zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
            {...zoomHandlers}
          >
            <div
              className="h-full select-none transition-transform duration-200 ease-out will-change-transform"
              style={zoomStyle}
            >
              <PackVisual product={product} eager />
            </div>
          </div>
          <IllustrationChip product={product} className="left-4 top-4 px-2.5 py-1 text-xs" />
          {hint}
        </div>
        <figcaption className="mt-3 text-center text-xs text-muted">
          Representative pack image. Final pack design coming soon.
        </figcaption>
      </figure>
    );
  }

  const view = views[active];

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {/* Rail shows about 5 thumbnails, then scrolls: sideways on phones, down on larger screens. */}
      <ul
        ref={rail}
        className="flex shrink-0 snap-x gap-3 overflow-x-auto overscroll-contain pb-1 [scrollbar-width:thin] sm:max-h-[31rem] sm:snap-y sm:flex-col sm:overflow-x-visible sm:overflow-y-auto sm:pb-0 sm:pr-1"
        aria-label="Product images"
      >
        {views.map((v, i) => (
          <li key={v.key} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={`Show ${v.label}`}
              aria-pressed={i === active}
              className={`flex size-20 items-center justify-center overflow-hidden rounded-2xl border bg-white p-1.5 transition ${
                i === active ? "border-chilli-600 ring-2 ring-chilli-600/20" : "border-line hover:border-chilli-200"
              }`}
            >
              <Image src={v.src} alt="" width={v.w} height={v.h} sizes="80px" className="h-full w-auto object-contain" />
            </button>
          </li>
        ))}
      </ul>

      <div className="relative flex-1">
        <div
          ref={frame}
          className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border border-line bg-white ${
            zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
          }`}
          {...zoomHandlers}
        >
          <Image
            key={view.src}
            src={view.src}
            alt={`Pramukh ${product.name}, ${view.label.toLowerCase()}`}
            width={view.w}
            height={view.h}
            sizes="(min-width: 1024px) 1200px, 100vw"
            quality={90}
            preload
            draggable={false}
            className={`${view.w === 1200 ? "h-full w-full object-cover" : "h-[88%] w-auto object-contain"} select-none transition-transform duration-200 ease-out will-change-transform`}
            style={zoomStyle}
          />
        </div>
        {hint}
        {views.length > 1 &&
          [
            { label: "Previous image", d: "M15 6l-6 6 6 6", to: active - 1, side: "left-3" },
            { label: "Next image", d: "M9 6l6 6-6 6", to: active + 1, side: "right-3" },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              aria-label={b.label}
              onClick={() => show(b.to)}
              className={`absolute ${b.side} top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/60 text-brand-ink opacity-60 shadow-sm backdrop-blur-sm transition hover:bg-white hover:opacity-100 focus-visible:opacity-100`}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={b.d} />
              </svg>
            </button>
          ))}
      </div>
    </div>
  );
}
