"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ProductHotspot } from "@/components/product/product-hotspot";
import { Sunburst } from "@/components/ui/sunburst";

type Pack = { slug: string; name: string; x: string; y: string; rotate: number; scale: number; z: number };

type Banner = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { href: string; label: string };
  secondary?: { href: string; label: string };
  /** Background and colour scheme of the slide. */
  theme: "red" | "maroon" | "haldi";
  packs: Pack[];
  /** Full-bleed photo behind the slide. */
  photo?: string;
  /** Cut-out spices placed behind the packs. */
  spread?: string;
  /** Loose spice on a scoop placed in front of the packs. */
  scoop?: string;
};

const banners: Banner[] = [
  {
    id: "flavours",
    eyebrow: "Since 2011 · Vadodara to the world",
    title: "Bringing India’s finest flavours to the world",
    body: "Ground spices, masalas and whole spices from Pramukh Food Exports, made for Indian kitchens and shipped to Australia, Canada, the UK and the UAE.",
    cta: { href: "/products", label: "Explore our range" },
    secondary: { href: "/about", label: "Our story" },
    theme: "red",
    spread: "/images/spices-spread.webp",
    packs: [
      { slug: "kashmiri-chilli-powder", name: "Kashmiri Chilli Powder", x: "6%", y: "14%", rotate: -9, scale: 0.82, z: 1 },
      { slug: "coriander-powder", name: "Coriander Powder", x: "58%", y: "14%", rotate: 9, scale: 0.82, z: 1 },
      { slug: "turmeric-powder", name: "Turmeric Powder", x: "30%", y: "4%", rotate: 0, scale: 1, z: 2 },
    ],
  },
  {
    id: "chillies",
    eyebrow: "The chilli collection",
    title: "Three reds. One for every dish.",
    body: "Kashmiri for colour, Premium for everyday balance, Hot for real fire. Ground from graded chillies and packed to keep their colour.",
    cta: { href: "/resources/blog/kashmiri-vs-hot-chilli", label: "Which chilli when?" },
    secondary: { href: "/products/hot-chilli-powder", label: "Shop Hot Chilli" },
    theme: "maroon",
    scoop: "/images/scoop-red-chilli.webp",
    packs: [
      { slug: "premium-chilli-powder", name: "Premium Chilli Powder", x: "2%", y: "16%", rotate: -6, scale: 0.86, z: 1 },
      { slug: "hot-chilli-powder", name: "Hot Chilli Powder", x: "31%", y: "2%", rotate: 2, scale: 1, z: 3 },
      { slug: "kashmiri-chilli-powder", name: "Kashmiri Chilli Powder", x: "60%", y: "16%", rotate: 7, scale: 0.86, z: 2 },
    ],
  },
  {
    id: "cold-ground",
    eyebrow: "Coldpress grinding",
    title: "Ground cool, so colour and aroma stay in the pack",
    body: "Our ground spices are milled with temperature control. The essential oils stay in the powder, not in the grinder.",
    cta: { href: "/resources/blog/what-is-cold-grinding", label: "How cold grinding works" },
    secondary: { href: "/products#ground-spices", label: "Ground spices" },
    theme: "haldi",
    photo: "/images/turmeric-mound.webp",
    scoop: "/images/scoop-turmeric.webp",
    packs: [
      { slug: "cumin-powder", name: "Cumin Powder", x: "4%", y: "12%", rotate: -7, scale: 0.84, z: 1 },
      { slug: "coriander-powder", name: "Coriander Powder", x: "60%", y: "12%", rotate: 7, scale: 0.84, z: 1 },
      { slug: "turmeric-powder", name: "Turmeric Powder", x: "31%", y: "2%", rotate: -1, scale: 1, z: 2 },
    ],
  },
];

const themes = {
  red: {
    bg: "bg-[radial-gradient(120%_120%_at_75%_40%,#f22d3a_0%,#c8161f_45%,#7d0d13_100%)]",
    rays: "#ffffff",
    raysOpacity: "opacity-[0.13]",
    text: "text-white",
    sub: "text-white/85",
    eyebrow: "text-haldi-300",
    cta: "bg-white text-chilli-700 hover:bg-haldi-300 hover:text-brand-ink",
    ghost: "border-white/50 text-white hover:bg-white/10",
    dot: "bg-white",
  },
  maroon: {
    bg: "bg-[radial-gradient(120%_120%_at_75%_40%,#8f1218_0%,#4d080c_60%,#2a0507_100%)]",
    rays: "#f22d3a",
    raysOpacity: "opacity-[0.22]",
    text: "text-white",
    sub: "text-white/80",
    eyebrow: "text-haldi-300",
    cta: "bg-chilli-500 text-white hover:bg-chilli-600",
    ghost: "border-white/40 text-white hover:bg-white/10",
    dot: "bg-white",
  },
  haldi: {
    bg: "bg-[#2a1606]",
    rays: "#f7b928",
    raysOpacity: "opacity-[0.12]",
    text: "text-white",
    sub: "text-white/85",
    eyebrow: "text-haldi-300",
    cta: "bg-haldi-400 text-brand-ink hover:bg-haldi-300",
    ghost: "border-white/50 text-white hover:bg-white/10",
    dot: "bg-white",
  },
} as const;

const INTERVAL = 6500;

export function HeroBanners() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((i: number) => setIndex((i + banners.length) % banners.length), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative isolate overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="grid [&>*]:col-start-1 [&>*]:row-start-1">
        {banners.map((b, i) => {
          const t = themes[b.theme];
          const active = i === index;
          return (
            <div
              key={b.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${banners.length}`}
              aria-hidden={!active}
              inert={!active}
              data-active={active}
              className={`group/slide relative transition-opacity duration-700 ${t.bg} ${
                active ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
            >
              {b.photo && (
                <>
                  <Image
                    src={b.photo}
                    alt=""
                    fill
                    sizes="100vw"
                    loading="lazy"
                    className="object-cover object-[70%_60%] transition-transform duration-[8000ms] ease-out group-data-[active=true]/slide:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(30_12_2/0.92)_0%,rgb(30_12_2/0.7)_45%,rgb(30_12_2/0.15)_100%)]" />
                </>
              )}
              <Sunburst
                color={t.rays}
                rays={22}
                className={`pointer-events-none absolute right-[-20%] top-1/2 size-[140%] -translate-y-1/2 md:right-[-30%] md:size-[120%] ${t.raysOpacity} motion-safe:animate-[pk-sway_14s_ease-in-out_infinite_alternate]`}
              />
              <div className="container-page relative grid items-center gap-6 pb-16 pt-12 md:grid-cols-[1.05fr_1fr] md:gap-10 md:py-20 lg:min-h-[35rem]">
                <div className="max-w-xl transition duration-700 ease-out group-data-[active=false]/slide:translate-y-4 group-data-[active=false]/slide:opacity-0">
                  <p className={`font-display text-xs font-semibold uppercase tracking-[0.18em] ${t.eyebrow}`}>{b.eyebrow}</p>
                  {i === 0 ? (
                    <h1 className={`mt-4 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-6xl ${t.text}`}>
                      {b.title}
                    </h1>
                  ) : (
                    <h2 className={`mt-4 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-6xl ${t.text}`}>
                      {b.title}
                    </h2>
                  )}
                  <p className={`mt-5 max-w-lg text-base leading-relaxed sm:text-lg ${t.sub}`}>{b.body}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={b.cta.href} className={`btn ${t.cta}`}>
                      {b.cta.label}
                    </Link>
                    {b.secondary && (
                      <Link href={b.secondary.href} className={`btn border ${t.ghost}`}>
                        {b.secondary.label}
                      </Link>
                    )}
                  </div>
                </div>

                <div className="relative mx-auto aspect-[1.25/1] w-full max-w-[35rem]">
                  {b.spread && (
                    <Image
                      src={b.spread}
                      alt=""
                      width={1400}
                      height={1302}
                      sizes="(min-width: 768px) 560px, 90vw"
                      loading={i === 0 ? "eager" : "lazy"}
                      className="absolute left-1/2 top-1/2 w-[105%] max-w-none -translate-x-1/2 -translate-y-[46%] opacity-95 transition duration-[1200ms] ease-out group-data-[active=false]/slide:scale-90 group-data-[active=false]/slide:opacity-0"
                    />
                  )}
                  {/* floor shadow */}
                  <div className="absolute inset-x-[10%] bottom-[2%] h-[10%] rounded-[50%] bg-black/30 blur-2xl" />
                  {b.packs.map((p, pi) => (
                    <div
                      key={p.slug}
                      className="absolute w-[40%] transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[active=false]/slide:translate-y-10 group-data-[active=false]/slide:opacity-0"
                      style={{
                        left: p.x,
                        top: p.y,
                        zIndex: p.z,
                        transitionDelay: active ? `${150 + pi * 120}ms` : "0ms",
                      }}
                    >
                      <Link
                        href={`/products/${p.slug}`}
                        tabIndex={active ? 0 : -1}
                        className="block transition duration-500 hover:-translate-y-2"
                        style={{ transform: `rotate(${p.rotate}deg) scale(${p.scale})` }}
                      >
                        <Image
                          src={`/products/${p.slug}/front.webp`}
                          alt={`Pramukh ${p.name}`}
                          width={995}
                          height={1400}
                          sizes="(min-width: 768px) 240px, 40vw"
                          loading={i === 0 ? "eager" : "lazy"}
                          fetchPriority={i === 0 && p.z === 2 ? "high" : "auto"}
                          className="aspect-[995/1400] w-full object-contain drop-shadow-[0_24px_28px_rgb(0_0_0/0.35)]"
                        />
                      </Link>
                    </div>
                  ))}
                  {/* quick-look hotspots, one per pack, set in the pack's outer top
                      corner (on the coloured band, clear of the logo and label). */}
                  {b.packs.map((p) => {
                    const left = parseFloat(p.x) < 20; // left-hand pack: use its left corner
                    const inset = (1 - p.scale) / 2; // packs are scaled about their centre
                    const across = left ? inset + 0.17 : 1 - inset - 0.17; // share of pack width
                    return (
                      <ProductHotspot
                        key={`${p.slug}-hot`}
                        slug={p.slug}
                        x={`calc(${p.x} + ${(40 * across).toFixed(1)}%)`}
                        y={`calc(${p.y} + ${(70 * (inset + 0.11)).toFixed(1)}%)`}
                        side={parseFloat(p.x) >= 50 ? "left" : "right"}
                        disabled={!active}
                      />
                    );
                  })}
                  {b.scoop && (
                    <Image
                      src={b.scoop}
                      alt=""
                      width={1000}
                      height={1050}
                      sizes="(min-width: 768px) 240px, 40vw"
                      loading="lazy"
                      className="absolute -bottom-[8%] -right-[4%] z-10 w-[42%] -rotate-6 drop-shadow-[0_20px_24px_rgb(0_0_0/0.45)] transition duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[active=true]/slide:delay-500 group-data-[active=false]/slide:translate-x-10 group-data-[active=false]/slide:opacity-0"
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-5 z-20">
        <div className="container-page flex items-center justify-between">
          <div className="flex gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index}
                className="group/dot flex h-6 items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${themes[banners[index].theme].dot} ${
                    i === index ? "w-10 opacity-100" : "w-4 opacity-40 group-hover/dot:opacity-70"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {[
              { label: "Previous slide", d: "M15 6l-6 6 6 6", to: index - 1 },
              { label: "Next slide", d: "M9 6l6 6-6 6", to: index + 1 },
            ].map((c) => (
              <button
                key={c.label}
                type="button"
                aria-label={c.label}
                onClick={() => go(c.to)}
                className="flex size-10 items-center justify-center rounded-full bg-white/90 text-brand-ink shadow transition hover:bg-white"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={c.d} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
