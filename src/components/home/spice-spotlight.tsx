import Link from "next/link";
import { IllustrationChip, PackVisual } from "@/components/product/pack-visual";
import { Icon } from "@/components/ui/icons";
import { Sunburst } from "@/components/ui/sunburst";
import { getProduct } from "@/data/products";
import { spotlight } from "@/data/spotlight";

/** "Spice of the month" band. Content comes from src/data/spotlight.ts. */
export function SpiceSpotlight() {
  const product = getProduct(spotlight.slug);
  if (!product) return null;
  return (
    <section className="container-page py-20 sm:py-24">
      <div
        data-reveal
        className="relative grid items-center gap-10 overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_80%_50%,#8f1218_0%,#4d080c_60%,#2a0507_100%)] p-8 text-white sm:p-12 md:grid-cols-[1.2fr_1fr]"
      >
        <Sunburst color="#f7b928" rays={20} className="pointer-events-none absolute -right-32 top-1/2 size-[36rem] -translate-y-1/2 opacity-[0.12]" />
        <div className="relative">
          <p className="eyebrow-light">Spice of the month · {spotlight.month}</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">{spotlight.title}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-white/80">{spotlight.body}</p>
          <ul className="mt-6 space-y-2.5">
            {spotlight.tips.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm text-white/90">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-haldi-300" /> {t}
              </li>
            ))}
          </ul>
          <Link href={`/products/${product.slug}`} className="btn mt-8 bg-haldi-400 text-brand-ink hover:bg-haldi-300">
            See {product.name}
          </Link>
        </div>
        <div className="relative mx-auto h-72 sm:h-80">
          <div className="absolute inset-x-[15%] bottom-0 h-6 rounded-[50%] bg-black/40 blur-xl" />
          <div className="relative h-full -rotate-3 transition duration-700 hover:rotate-0">
            <PackVisual product={product} sizes="260px" />
          </div>
          <IllustrationChip product={product} className="bottom-2 left-1/2 -translate-x-1/2" />
        </div>
      </div>
    </section>
  );
}
