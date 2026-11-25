import Image from "next/image";
import type { Product } from "@/data/products";
import { PACK_SIZE } from "@/lib/media";
import { DrawnPack } from "./drawn-pack";

/**
 * The product's pack. Uses the real mockup when we have one; otherwise draws
 * a branded pouch in the spice's own colour so the whole range looks consistent.
 */
export function PackVisual({
  product,
  sizes = "(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 80vw",
  className = "",
  eager = false,
}: {
  product: Product;
  sizes?: string;
  className?: string;
  eager?: boolean;
}) {
  if (product.images) {
    return (
      <Image
        src={product.images.front}
        alt={`Pramukh ${product.name} pack`}
        {...PACK_SIZE}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className={`aspect-[995/1400] h-full w-auto max-w-none shrink-0 object-contain drop-shadow-[0_18px_24px_rgb(60_20_10/0.25)] ${className}`}
      />
    );
  }
  return <DrawnPack product={product} className={className} />;
}

/**
 * Small disclaimer chip for products without real pack artwork.
 * Place inside a `relative` container; pass position classes via `className`.
 */
export function IllustrationChip({ product, className = "" }: { product: Product; className?: string }) {
  if (product.images) return null;
  return (
    <span
      className={`pointer-events-none absolute rounded-md bg-brand-ink/70 px-2 py-0.5 text-[0.625rem] font-medium tracking-wide text-white backdrop-blur-sm ${className}`}
    >
      For illustration only
    </span>
  );
}
