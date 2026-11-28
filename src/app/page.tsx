import Image from "next/image";
import Link from "next/link";
import { BestsellerStage } from "@/components/home/bestseller-stage";
import { CollectionShowcase } from "@/components/home/collection-showcase";
import { HeroBanners } from "@/components/home/hero-banners";
import { LeaderVisual } from "@/components/home/leader-visual";
import { SpiceBoxFaq } from "@/components/home/spice-box-faq";
import { SpiceSpotlight } from "@/components/home/spice-spotlight";
import { Testimonials } from "@/components/home/testimonials";
import { ProcessSteps } from "@/components/home/process-steps";
import { PackVisual } from "@/components/product/pack-visual";
import { ProductHotspot } from "@/components/product/product-hotspot";
import { RecipeCard } from "@/components/resources/cards";
import { Certifications } from "@/components/site/certifications";
import { ArrowLink } from "@/components/ui/arrow-link";
import { IconBadge } from "@/components/ui/icon-badge";
import { Icon, type IconName } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Sunburst } from "@/components/ui/sunburst";
import { categories, featuredProducts, products, productsIn } from "@/data/products";
import { recipes } from "@/data/resources";
import { company } from "@/data/site";
import { SCOOP_SIZE } from "@/lib/media";
import { revealDelay, stagger } from "@/lib/reveal";

const promises: { icon: IconName; title: string; body: string }[] = [
  { icon: "leaf", title: "Pure & Natural", body: "No artificial colours, no preservatives." },
  { icon: "taste", title: "Authentic Taste", body: "Rich aroma and flavour in every pinch." },
  { icon: "medal", title: "Premium Quality", body: "Carefully sourced, processed and packed." },
  { icon: "globe", title: "Trusted Worldwide", body: "Across India and in four export markets." },
];

const worldOfSpices = [
  { name: "Turmeric", slug: "turmeric-powder", image: "/images/scoop-turmeric.webp", tint: "#f2b705", line: "Golden haldi with natural curcumin." },
  { name: "Red Chilli", slug: "kashmiri-chilli-powder", image: "/images/scoop-red-chilli.webp", tint: "#d3272c", line: "Three heats, one deep red colour." },
  { name: "Coriander", slug: "coriander-powder", image: "/images/scoop-coriander.webp", tint: "#8a9a3b", line: "Citrusy dhaniya that thickens gravies." },
  { name: "Cumin", slug: "cumin-powder", image: "/images/scoop-cumin.webp", tint: "#8b5a2b", line: "Smoky, nutty jeera for dal and raita." },
];


export default function Home() {
  const categoryPreview = {
    "ground-spices": featuredProducts.slice(0, 3),
    "blend-spices": productsIn("blend-spices").slice(0, 3),
    "whole-spices": productsIn("whole-spices").slice(5, 8),
  } as const;

  return (
    <>
      <HeroBanners />

      {/* Promise strip */}
      <section aria-label="Our promise" className="border-b border-line bg-white">
        <ul className="container-page grid grid-cols-1 gap-x-6 gap-y-8 py-10 min-[400px]:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <li key={p.title} data-reveal style={stagger(i)} className="flex items-start gap-4">
              <IconBadge icon={p.icon} size="md" />
              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-brand-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Spice marquee */}
      <section aria-label="Our spices" className="marquee overflow-hidden bg-chilli-600 py-5 text-white">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex gap-10">
              {["Haldi", "Jeera", "Dhaniya", "Kashmiri Mirch", "Garam Masala", "Hing", "Elaichi", "Kesar", "Ajwain", "Kalonji", "Saunf", "Methi"].map((w) => (
                <span key={w} className="flex items-center gap-10">
                  {w}
                  <span className="size-3 rotate-45 bg-haldi-400" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-20 sm:py-24">
        <SectionHeading eyebrow="Our range" title={`${products.length}+ spices, three ways`}>
          From single-spice powders to regional masalas and hand-sorted whole spices, in pack sizes from 50 g to 5 kg.
        </SectionHeading>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              data-reveal
              style={stagger(i)}
              href={`/products#${c.id}`}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgb(92_10_15/0.45)]"
            >
              <div
                className="relative flex h-64 items-end justify-center gap-[-1rem] overflow-hidden px-6 pt-8"
                style={{ background: `radial-gradient(circle at 50% 100%, color-mix(in oklab, ${c.swatch} 45%, white), color-mix(in oklab, ${c.swatch} 10%, white) 70%)` }}
              >
                <Sunburst color="#fff" rays={16} className="absolute inset-0 size-full opacity-40" />
                {categoryPreview[c.id].map((p, i) => (
                  <div
                    key={p.slug}
                    className={`relative -mx-3 transition duration-500 ${i === 1 ? "z-10 h-48 group-hover:-translate-y-2" : "h-40 group-hover:-translate-y-1"} ${i === 0 ? "-rotate-6" : i === 2 ? "rotate-6" : ""}`}
                  >
                    <PackVisual product={p} sizes="160px" />
                  </div>
                ))}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-brand-ink">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
                <p className="mt-5 flex items-center justify-between font-display text-sm font-semibold text-chilli-600">
                  <span>{productsIn(c.id).length} products</span>
                  <span className="flex items-center gap-1 transition group-hover:gap-2">
                    View all <Icon name="arrow" className="size-4" />
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-blush py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Bestsellers"
            title="The everyday six"
            action={<ArrowLink href="/products">All products</ArrowLink>}
          >
            The spices every Indian kitchen reaches for daily, in 200 g, 500 g and 1 kg zip pouches.
          </SectionHeading>
          {/* Every scoop peeks out to the left, so each gap holds at most one
              scoop whether the row has 2, 3 or 6 cards. */}
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
            {featuredProducts.map((p) => (
              <BestsellerStage key={p.slug} product={p} side="left" />
            ))}
          </div>
        </div>
      </section>

      <CollectionShowcase />

      {/* World of spices */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="World of spices" title="Colour you can see. Aroma you can smell." align="center">
            Four everyday spices, ground cool so they look and smell the way nature made them.
          </SectionHeading>
          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {worldOfSpices.map((w, i) => (
              <li key={w.name} data-reveal style={stagger(i)} className="relative">
                <Link href={`/products/${w.slug}`} className="group flex flex-col items-center text-center">
                  <div className="relative flex aspect-square w-full items-center justify-center">
                    <span className="absolute inset-[12%] rounded-full transition duration-700 group-hover:scale-110" style={{ background: `radial-gradient(circle, color-mix(in oklab, ${w.tint} 30%, white) 0%, transparent 70%)` }} />
                    <Image src={w.image} alt={`${w.name} on a wooden scoop`} {...SCOOP_SIZE} sizes="(min-width: 1024px) 280px, 45vw" className="relative w-[88%] transition duration-700 ease-out group-hover:-rotate-6 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-brand-ink group-hover:text-chilli-600">{w.name}</h3>
                  <p className="mt-1 max-w-[26ch] text-sm text-muted">{w.line}</p>
                </Link>
                {/* quick-look dot on the powder in the scoop (same square as the image) */}
                <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square [&>*]:pointer-events-auto">
                  <ProductHotspot slug={w.slug} x="38%" y="54%" side={i % 2 ? "left" : "right"} tone="dark" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Full-bleed image band */}
      <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden">
        <Image src="/images/golden-spices.webp" alt="Whole Indian spices in warm light" fill sizes="100vw" className="parallax -z-10 scale-125 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(20_8_4/0.85)_0%,rgb(20_8_4/0.55)_50%,rgb(20_8_4/0.1)_100%)]" />
        <div className="container-page py-24 text-white">
          <p data-reveal className="eyebrow-light">A pinch of truth</p>
          <h2 data-reveal style={revealDelay(120)} className="mt-4 max-w-2xl font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.01em] sm:text-6xl">
            Real flavour. Real colour. Nothing else.
          </h2>
          <p data-reveal style={revealDelay(240)} className="mt-6 max-w-xl text-lg text-white/85">
            No added colours, no fillers, no shortcuts. Just spice, sourced from India&rsquo;s growing belts and packed the day it is ground.
          </p>
          <Link data-reveal style={revealDelay(360)} href="/about" className="btn btn-light mt-10 px-7 py-3.5">
            Know more about us
          </Link>
        </div>
      </section>

      {/* Story */}
      <section className="container-page grid items-center gap-12 overflow-x-clip py-20 sm:py-28 lg:grid-cols-2">
        <LeaderVisual />
        <div>
          <p className="eyebrow">“Pramukh” means leader</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-4xl">
            Leading with quality since {company.since}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {company.legalName} is a manufacturer, exporter and supplier of premium Indian spices from Vadodara, Gujarat.
            For over a decade we have earned the trust of families, retailers and importers by delivering the same
            authentic taste in every pack.
          </p>
          {/* Number first, label under it: numbers line up however long the label is. */}
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {(
              [
                { k: `${2026 - company.since}+`, v: "Years", icon: "clock" },
                { k: `${products.length}+`, v: "Products", icon: "leaf" },
                { k: `${company.exportMarkets.length}`, v: "Export markets", icon: "globe" },
                { k: `${company.certifications.length}`, v: "Certifications", icon: "shield" },
              ] as const
            ).map((s) => (
              <div key={s.v} className="group flex flex-col-reverse justify-end gap-1.5 bg-white px-5 py-5 transition-colors hover:bg-chilli-50">
                <dt className="text-[0.6875rem] font-semibold uppercase leading-snug tracking-wider text-muted">{s.v}</dt>
                <dd className="flex items-center justify-between gap-2">
                  <span className="font-display text-3xl font-extrabold leading-none tabular-nums text-brand-ink" data-reveal data-count={parseInt(s.k)} data-suffix={s.k.endsWith("+") ? "+" : ""}>
                    {s.k}
                  </span>
                  <Icon name={s.icon} className="size-5 text-chilli-600/70 transition-colors group-hover:text-chilli-600" />
                </dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="btn btn-primary mt-10">
            Read our story
          </Link>
        </div>
      </section>

      <ProcessSteps />

      <SpiceSpotlight />

      {/* Recipes */}
      <section className="container-page py-20 sm:py-24">
        <SectionHeading
          eyebrow="From our kitchen"
          title="Recipes made with Pramukh"
          action={<ArrowLink href="/resources">All recipes &amp; articles</ArrowLink>}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.slice(0, 3).map((r) => (
            <RecipeCard key={r.slug} recipe={r} />
          ))}
        </div>
      </section>

      {/* Export + certifications */}
      <section className="container-page">
        <div data-reveal className="grid gap-10 rounded-[2rem] border border-line bg-white p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Global export presence</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.01em] text-brand-ink">Indian flavour, shipped worldwide</h2>
            <p className="mt-4 leading-relaxed text-muted">
              We supply retailers, distributors and importers with private and Pramukh-branded spices that meet
              international food safety standards.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {company.exportMarkets.map((m) => (
                <li key={m} className="inline-flex items-center gap-1.5 rounded-full bg-chilli-50 px-4 py-2 font-display text-sm font-medium text-chilli-700">
                  <Icon name="pin" className="size-4" /> {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Certificates &amp; memberships</p>
            <Certifications variant="compact" />
          </div>
        </div>
      </section>

      <Testimonials />

      <SpiceBoxFaq />

      {/* CTA */}
      <section className="container-page mt-20">
        <div data-reveal="scale" className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_140%_at_100%_0%,#ffd56a,#f7b928_45%,#e9a21b)] px-8 py-14 sm:px-14">
          <Sunburst color="#fff" rays={20} className="absolute -right-40 -top-40 size-[40rem] opacity-30" />
          <div className="relative max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-4xl">
              Looking for a spice partner for your store or import business?
            </h2>
            <p className="mt-4 text-lg text-brand-ink/80">
              Bulk packs, private labelling and export orders. Tell us what you need and our team will reply within one
              working day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Send a trade enquiry
              </Link>
              <a href={company.phone.href} className="btn border border-brand-ink/30 text-brand-ink hover:bg-white/40">
                Call {company.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
