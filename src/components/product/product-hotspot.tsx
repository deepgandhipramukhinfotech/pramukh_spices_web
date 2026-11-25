"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { getCategory, getProduct } from "@/data/products";
import { Icon } from "@/components/ui/icons";
import { PackVisual } from "./pack-visual";

/**
 * A breathing dot placed over a product in a photo. Hover (or focus, or tap on
 * touch screens) opens a small card with the pack, its name, sizes and a link.
 * Place it inside a `relative` box; `x`/`y` position the dot's centre.
 */
export function ProductHotspot({
  slug,
  x,
  y,
  side = "right",
  tone = "light",
  disabled = false,
}: {
  slug: string;
  x: string;
  y: string;
  /** Which side of the dot the card opens on. */
  side?: "left" | "right";
  /** `dark` adds a darker halo for light backgrounds. */
  tone?: "light" | "dark";
  /** Hide the hotspot (e.g. on an inactive carousel slide). */
  disabled?: boolean;
}) {
  const product = getProduct(slug);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const cardId = useId();

  // Tap outside (touch screens) or Escape closes it.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!product) return null;
  const left = side === "left";

  return (
    <div
      ref={root}
      data-open={open}
      className={`group/hot absolute z-30 -ml-4 -mt-4 transition-opacity duration-500 hover:z-40 data-[open=true]:z-40 ${
        disabled ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ left: x, top: y } as CSSProperties}
    >
      <button
        type="button"
        aria-label={`${product.name}: quick look`}
        aria-expanded={open}
        aria-controls={cardId}
        onClick={() => setOpen((o) => !o)}
        className={`relative flex size-8 items-center justify-center rounded-full bg-white/25 ring-1 ring-white/70 backdrop-blur-sm transition duration-300 hover:scale-110 ${
          tone === "dark" ? "shadow-[0_0_0_6px_rgb(43_42_41/0.12),0_4px_14px_rgb(0_0_0/0.35)]" : "shadow-[0_4px_14px_rgb(0_0_0/0.35)]"
        }`}
      >
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-white/50 motion-safe:animate-[pk-breathe_2.4s_ease-out_infinite]" />
        <span aria-hidden="true" className="relative size-3 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.4)] transition group-hover/hot:scale-75 group-data-[open=true]/hot:scale-75" />
      </button>

      {/* card: a bottom sheet on phones, beside the dot from sm up. The padded
          wrapper is a hover bridge so the pointer can travel from dot to card. */}
      <div
        id={cardId}
        className={`invisible fixed inset-x-4 bottom-4 z-50 opacity-0 transition duration-300 ease-out group-focus-within/hot:visible group-focus-within/hot:opacity-100 group-hover/hot:visible group-hover/hot:opacity-100 group-data-[open=true]/hot:visible group-data-[open=true]/hot:opacity-100 sm:absolute sm:inset-x-auto sm:bottom-auto sm:top-1/2 sm:w-[17rem] sm:-translate-y-1/2 ${
          left ? "sm:right-full sm:pr-4" : "sm:left-full sm:pl-4"
        }`}
      >
        <div
          className={`relative grid grid-cols-[4.5rem_1fr] items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 text-left shadow-[0_24px_50px_-20px_rgb(30_10_5/0.55)] ring-1 ring-black/5 backdrop-blur transition duration-300 ease-out group-hover/hot:translate-x-0 group-focus-within/hot:translate-x-0 group-data-[open=true]/hot:translate-x-0 ${
            left ? "sm:translate-x-2" : "sm:-translate-x-2"
          }`}
        >
          {/* notch pointing at the dot */}
          <span
            aria-hidden="true"
            className={`absolute top-1/2 hidden size-3 -translate-y-1/2 rotate-45 bg-white/95 sm:block ${left ? "-right-1.5" : "-left-1.5"}`}
          />
          <div className="flex h-[5.25rem] items-center justify-center rounded-xl bg-cream">
            <div className="h-[86%]">
              <PackVisual product={product} sizes="72px" />
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-chilli-600">
              {getCategory(product.category).name}
            </p>
            <p className="mt-0.5 font-display text-[0.9375rem] font-semibold leading-snug text-brand-ink">{product.name}</p>
            <p className="mt-1 truncate text-xs tabular-nums text-muted">{product.sizes.join(" · ")}</p>
            <Link
              href={`/products/${product.slug}`}
              className="mt-2 inline-flex items-center gap-1 font-display text-xs font-semibold text-brand-ink underline decoration-chilli-600/40 decoration-2 underline-offset-4 transition-[gap,color] hover:gap-1.5 hover:text-chilli-600"
            >
              View product <Icon name="arrow" className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
