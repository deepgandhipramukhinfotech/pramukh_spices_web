"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { SCOOP_SIZE } from "@/lib/media";
import { IllustrationChip, PackVisual } from "./pack-visual";
import { SizePicker } from "./size-picker";
import { AddToEnquiry } from "@/components/enquiry/add-to-enquiry";

/**
 * Catalogue card: clean pack shot, quick-view eye, title and selectable pack sizes.
 * No prices or cart: the site is a showcase and enquiry catalogue.
 */
export function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [quickView, setQuickView] = useState(false);
  const href = `/products/${product.slug}`;

  return (
    <article data-reveal className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-2 transition duration-300 hover:border-chilli-200 hover:shadow-[0_18px_40px_-24px_rgb(92_10_15/0.4)]">
      <div className="relative">
        <Link
          href={href}
          aria-label={product.name}
          className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white"
        >
          {product.scoop && (
            <Image
              src={product.scoop}
              alt=""
              {...SCOOP_SIZE}
              sizes="(min-width: 1024px) 160px, 30vw"
              className="absolute -bottom-[10%] -right-[14%] w-[55%] rotate-12 opacity-0 transition duration-700 ease-out group-hover:-translate-x-[10%] group-hover:-translate-y-[6%] group-hover:opacity-100"
            />
          )}
          <div className="relative h-[94%] transition duration-500 group-hover:scale-[1.04]">
            <PackVisual product={product} />
          </div>
          {/* soft floor shadow like a studio pack shot */}
          <span className="absolute bottom-[3%] left-1/2 h-3 w-[55%] -translate-x-1/2 rounded-[50%] bg-black/10 blur-md" />
        </Link>

        {product.featured && (
          <span className="absolute left-2 top-2 rounded-md bg-chilli-600 px-2.5 py-1 text-[0.6875rem] font-semibold text-white">
            Bestseller
          </span>
        )}
        <IllustrationChip product={product} className="bottom-2 left-2" />
        <button
          type="button"
          onClick={() => setQuickView(true)}
          aria-label={`Quick view ${product.name}`}
          className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-white/90 text-brand-ink shadow-sm transition hover:bg-chilli-600 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <h3 className="text-[0.9375rem] font-semibold leading-snug tracking-tight text-brand-ink">
          <Link href={href} className="line-clamp-1 transition-colors hover:text-chilli-600" title={product.name}>
            {product.name}
            {product.hindi && <span className="sr-only"> ({product.hindi})</span>}
          </Link>
        </h3>

        {/* Sizes as a quiet spec line; choosing a size happens on the product page. */}
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
          <span className="sr-only">Available in </span>
          {product.sizes.map((s, i) => (
            <span key={s} className="whitespace-nowrap tabular-nums">
              {i > 0 && (
                <span aria-hidden="true" className="mx-1.5 inline-block size-[3px] -translate-y-[3px] rounded-full bg-muted/50" />
              )}
              {s}
            </span>
          ))}
        </p>
      </div>

      {quickView && <QuickView product={product} size={size} setSize={setSize} onClose={() => setQuickView(false)} />}
    </article>
  );
}

function QuickView({
  product,
  size,
  setSize,
  onClose,
}: {
  product: Product;
  size: string;
  setSize: (s: string) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-label={`${product.name} quick view`}
      className="m-auto w-[min(860px,calc(100vw-2rem))] rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-brand-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
        <div className="relative flex aspect-square items-center justify-center rounded-2xl bg-cream">
          <div className="h-[86%]">
            <PackVisual product={product} sizes="400px" eager />
          </div>
          <IllustrationChip product={product} className="bottom-3 left-3" />
        </div>
        <div className="flex flex-col">
          <h2 className="font-display text-xl font-semibold tracking-tight text-brand-ink">{product.name}</h2>
          {product.hindi && <p className="mt-1 text-muted" lang="hi">{product.hindi}</p>}
          <p className="mt-4 text-sm leading-relaxed text-brand-ink/80">{product.description}</p>
          <p className="mt-6 text-sm font-semibold text-brand-ink">
            Pack size: <span className="text-chilli-600">{size}</span>
          </p>
          <SizePicker sizes={product.sizes} value={size} onChange={setSize} className="mt-2" />
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <AddToEnquiry slug={product.slug} size={size} />
            <Link href={`/products/${product.slug}`} className="btn btn-outline">
              View full details
            </Link>
            <button type="button" onClick={() => ref.current?.close()} className="px-2 font-display text-sm font-semibold text-muted underline-offset-4 hover:text-brand-ink hover:underline">
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
