import Link from "next/link";
import { categories } from "@/data/products";
import { company, nav } from "@/data/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-chilli-900 text-white/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="space-y-5">
          <div className="inline-flex rounded-2xl bg-white p-3">
            <Logo className="h-14 w-auto" />
          </div>
          <p className="max-w-xs text-sm leading-relaxed">
            {company.legalName} Manufacturer, exporter and supplier of premium Indian spices since{" "}
            {company.since}.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-haldi-300">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-haldi-300">Our range</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products#${c.id}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products/pure-spanish-saffron" className="hover:text-white">
                Pure Spanish Saffron
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-haldi-300">Get in touch</h2>
          <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed">
            <p>{company.address.lines.join(", ")}</p>
            <p>
              <a href={company.phone.href} className="hover:text-white">
                {company.phone.display}
              </a>
              <br />
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </p>
            <p>Mon – Sat, 9 AM – 5 PM</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {company.since}–2026 {company.legalName} All rights reserved.
          </p>
          <p className="font-display font-semibold tracking-wide text-haldi-300">{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
