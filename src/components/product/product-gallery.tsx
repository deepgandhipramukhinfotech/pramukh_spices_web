"use client";

import Image from "next/image";
import { useRef, useState } from "react";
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
      <ul className="flex gap-3 sm:flex-col" aria-label="Product images">
        {views.map((v, i) => (
          <li key={v.key}>
            <button
              type="button"
              onClick={() => {
                setActive(i);
                setZoomed(false);
              }}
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
      </div>
    </div>
  );
}
