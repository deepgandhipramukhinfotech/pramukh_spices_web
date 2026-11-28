import Link from "next/link";
import type { CSSProperties } from "react";
import { PackVisual } from "@/components/product/pack-visual";
import { Icon } from "@/components/ui/icons";
import { Sunburst } from "@/components/ui/sunburst";
import { type CategoryId, type Product, productsIn } from "@/data/products";
import { stagger } from "@/lib/reveal";

/** Pack slots in a cluster: centre x (%), top (%), height (%), tilt (deg), stacking. Back row first. */
const SLOTS = [
  { x: 20, y: 4, h: 58, r: -7, z: 1 },
  { x: 80, y: 4, h: 58, r: 7, z: 1 },
  { x: 50, y: 0, h: 64, r: 0, z: 2 },
  { x: 29, y: 36, h: 60, r: -3, z: 3 },
  { x: 71, y: 36, h: 60, r: 3, z: 3 },
  { x: 50, y: 40, h: 60, r: 0, z: 4 },
];

const groups: { id: CategoryId; label: string; pick: (list: Product[]) => Product[] }[] = [
  { id: "ground-spices", label: "Ground spices", pick: (l) => l.filter((p) => p.images).slice(0, 6) },
  { id: "blend-spices", label: "Masala blends", pick: (l) => l.slice(0, 6) },
];

/**
 * "Explore our spice collection": two overlapping clusters of packs on a
 * framed, sunburst backdrop, with one call to action.
 */
export function CollectionShowcase() {
  const clusters = groups.map((g) => ({ ...g, packs: g.pick(productsIn(g.id)) }));
  const hasIllustrations = clusters.some((c) => c.packs.some((p) => !p.images));

  return (
    <section className="container-page py-20 sm:py-24">
      <div
        data-reveal
        className="relative isolate overflow-hidden rounded-[2rem] border-2 border-haldi-500 bg-[linear-gradient(180deg,#fffaf6_0%,#fdf1d8_100%)] px-5 py-12 sm:px-10 sm:py-14"
      >
        <Sunburst color="#f7b928" rays={24} className="absolute left-1/2 top-1/2 -z-10 size-[70rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]" />

        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">The Pramukh range</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-4xl">
            Explore our spice collection
          </h2>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6">
          {clusters.map((c, ci) => (
            <Link
              key={c.id}
              href={`/products#${c.id}`}
              data-reveal
              style={stagger(ci)}
              className="group flex flex-col items-center"
              aria-label={`${c.label}: view all`}
            >
              <div className="relative aspect-[4/3] w-full max-w-lg">
                <span className="absolute inset-x-[10%] bottom-[2%] h-[8%] rounded-[50%] bg-black/15 blur-xl" aria-hidden="true" />
                {c.packs.map((p, i) => {
                  const s = SLOTS[i];
                  const spread = s.x === 50 ? 0 : s.x < 50 ? -4 : 4;
                  return (
                    <div
                      key={p.slug}
                      className="absolute transition duration-500 ease-out group-hover:[translate:var(--spread)_-3%]"
                      style={
                        {
                          left: `${s.x}%`,
                          top: `${s.y}%`,
                          height: `${s.h}%`,
                          zIndex: s.z,
                          transform: `translateX(-50%) rotate(${s.r}deg)`,
                          "--spread": `${spread}%`,
                        } as CSSProperties
                      }
                    >
                      <PackVisual product={p} sizes="(min-width: 768px) 180px, 30vw" />
                    </div>
                  );
                })}
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wide text-chilli-600 transition-[gap] group-hover:gap-2.5">
                {c.label} <Icon name="arrow" className="size-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <Link href="/products" className="btn bg-brand-ink px-8 py-3.5 text-white hover:bg-chilli-600">
            Explore collection
          </Link>
          {hasIllustrations && <p className="text-xs text-muted">Some pack images are for illustration only.</p>}
        </div>
      </div>
    </section>
  );
}
