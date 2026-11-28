import { FLAVOUR_LABELS, flavours } from "@/data/flavour";

/** Small 5-step bars for heat, colour, aroma and pungency. Renders nothing for products without a profile. */
export function FlavourProfile({ slug }: { slug: string }) {
  const f = flavours[slug];
  if (!f) return null;
  return (
    <div className="mt-7 rounded-2xl border border-line bg-white p-5">
      <p className="font-display text-sm font-semibold text-brand-ink">Flavour profile</p>
      <dl className="mt-4 grid gap-3.5">
        {FLAVOUR_LABELS.map((l) => (
          <div key={l.key} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 text-sm">
            <dt className="font-medium text-brand-ink">{l.label}</dt>
            <dd>
              <span className="sr-only">
                {f[l.key]} out of 5 ({l.low} to {l.high})
              </span>
              <span aria-hidden="true" className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={`h-2 flex-1 rounded-full ${n <= f[l.key] ? "bg-chilli-600" : "bg-chilli-100"}`} />
                ))}
              </span>
              <span aria-hidden="true" className="mt-1 flex justify-between text-[0.6875rem] uppercase tracking-wider text-muted">
                <span>{l.low}</span>
                <span>{l.high}</span>
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
