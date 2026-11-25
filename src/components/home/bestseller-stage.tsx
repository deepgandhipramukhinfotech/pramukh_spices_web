"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import type { Product } from "@/data/products";
import { SCOOP_SIZE } from "@/lib/media";
import { Icon } from "@/components/ui/icons";
import { Sunburst } from "@/components/ui/sunburst";
import { PackVisual } from "@/components/product/pack-visual";

/** Largest pack tilt in degrees when the pointer is at a card edge. */
const TILT = 9;

/**
 * Bestseller "stage": the card itself stays flat; only what is on it moves.
 * The pack tilts toward the pointer while the scoop and floor shadow drift the
 * other way, which reads as depth. A soft glare follows the pointer. The spice scoop peeks out from one
 * side of the card (`side`), only a little, so neighbouring cards never clash.
 */
export function BestsellerStage({ product, side }: { product: Product; side: "left" | "right" }) {
  const card = useRef<HTMLDivElement>(null);
  const href = `/products/${product.slug}`;

  const onMove = (e: PointerEvent) => {
    const el = card.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", ((px - 0.5) * 2).toFixed(3)); // -1..1
    el.style.setProperty("--my", ((py - 0.5) * 2).toFixed(3));
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = card.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

  const left = side === "left";

  return (
    <article data-reveal className="group">
      <div
        ref={card}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative"
        style={{ "--mx": "0", "--my": "0", "--gx": "50%", "--gy": "30%" } as CSSProperties}
      >
        {/* stage: backdrop, rays, floor */}
        <Link href={href} aria-label={product.name} className="relative block aspect-[4/4.4]">
          <span
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-[1.75rem] shadow-[0_30px_50px_-30px_rgb(60_20_10/0.55)] ring-1 ring-black/5"
            style={{
              background: `radial-gradient(120% 90% at 50% 20%, color-mix(in oklab, ${product.swatch} 22%, white) 0%, color-mix(in oklab, ${product.swatch} 55%, white) 70%, color-mix(in oklab, ${product.swatch} 70%, #fff4e6) 100%)`,
            }}
          >
            <Sunburst color="#fff" rays={18} className="absolute -top-1/4 left-1/2 size-[150%] -translate-x-1/2 opacity-30 transition-transform duration-[1.2s] ease-out group-hover:rotate-6" />
            {/* glare that follows the pointer */}
            <span className="absolute inset-0 opacity-0 transition-opacity duration-300 [background:radial-gradient(circle_at_var(--gx)_var(--gy),rgb(255_255_255/0.55),transparent_45%)] group-hover:opacity-100" />
          </span>

          {/* floor ellipse the pack stands on */}
          <span
            aria-hidden="true"
            className="absolute inset-x-[16%] bottom-[7%] h-[9%] rounded-[50%] bg-black/20 blur-md transition duration-500 group-hover:inset-x-[20%] group-hover:bg-black/15"
            style={{ transform: "translateX(calc(var(--mx) * -8px))", transition: "transform 400ms ease-out" }}
          />

          {/* loose spice on a scoop, peeking out one side (behind the pack) */}
          {product.scoop && (
            <span
              aria-hidden="true"
              className={`absolute bottom-[1%] w-[60%] transition-[translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                left
                  ? "-left-[3%] group-hover:-translate-x-[4%] lg:-left-[8%]"
                  : "-right-[3%] group-hover:translate-x-[4%] lg:-right-[8%]"
              }`}
              style={{
                transform: "translate(calc(var(--mx) * -12px), calc(var(--my) * -7px))",
                transition: "transform 400ms ease-out",
              }}
            >
              <Image
                src={product.scoop}
                alt=""
                {...SCOOP_SIZE}
                sizes="(min-width: 1024px) 220px, 30vw"
                className={`w-full drop-shadow-[0_14px_14px_rgb(60_20_10/0.4)] ${left ? "-scale-x-100 rotate-6" : "-rotate-6"}`}
              />
            </span>
          )}

          {/* the pack, closest to the viewer */}
          <span
            className="absolute inset-x-0 bottom-[11%] top-[15%] flex justify-center transition duration-500 ease-out group-hover:-translate-y-[3%]"
            style={{
              transform:
                "perspective(700px) translate(calc(var(--mx) * 7px), calc(var(--my) * 5px)) rotateY(calc(var(--mx) * " +
                TILT +
                "deg)) rotateX(calc(var(--my) * -" +
                TILT * 0.6 +
                "deg))",
              transition: "transform 400ms ease-out",
            }}
          >
            <span className="h-full drop-shadow-[0_22px_22px_rgb(40_15_5/0.35)]">
              <PackVisual product={product} sizes="(min-width: 1024px) 260px, 40vw" />
            </span>
          </span>

          {product.featured && (
            <span
              className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 font-display text-[0.6875rem] font-semibold text-chilli-700 shadow-sm backdrop-blur sm:left-4 sm:top-4"
            >
              Bestseller
            </span>
          )}
        </Link>

        {/* caption */}
        <div className="mt-4 flex items-end justify-between gap-3 px-1">
          <div className="min-w-0">
            <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-brand-ink sm:text-lg">
              <Link href={href} className="transition-colors hover:text-chilli-600">
                {product.name}
              </Link>
            </h3>
            <p className="mt-0.5 truncate text-[0.8125rem] text-muted">
              <span className="tabular-nums">{product.sizes.join(" · ")}</span>
            </p>
          </div>
          <Link
            href={href}
            aria-label={`View ${product.name}`}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-ink shadow-sm ring-1 ring-line transition lg:hidden xl:flex group-hover:bg-chilli-600 group-hover:text-white group-hover:ring-chilli-600"
          >
            <Icon name="arrow" className="size-4 transition-transform group-hover:-rotate-45" />
          </Link>
        </div>
      </div>
    </article>
  );
}
