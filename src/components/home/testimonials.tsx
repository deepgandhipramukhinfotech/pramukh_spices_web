import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/testimonials";
import { stagger } from "@/lib/reveal";

/** What retailers, chefs and importers say. Text only, no photos. */
export function Testimonials() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="In their words" title="Trusted by stores, kitchens and importers" align="center">
          From neighbourhood grocers in Gujarat to importers in Australia.
        </SectionHeading>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.name} data-reveal style={stagger(i % 3)}>
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7">
                <span aria-hidden="true" className="font-serif text-6xl leading-none text-chilli-600/25">
                  &ldquo;
                </span>
                <blockquote className="-mt-4 flex-1 text-[0.9375rem] leading-relaxed text-brand-ink/85">{t.quote}</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="font-display text-sm font-semibold text-brand-ink">{t.name}</p>
                  <p className="text-xs text-muted">
                    {t.role} · {t.place}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
