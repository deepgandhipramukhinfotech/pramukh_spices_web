import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/site/contact-form";
import { IconBadge } from "@/components/ui/icon-badge";
import { Icon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/section-heading";
import { company, mapsEmbedUrl, mapsLinkUrl } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact ${company.legalName}, Vadodara, for trade, export and private-label spice enquiries.`,
  path: "/contact",
  image: "contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero image="/images/spice-spoons.webp" eyebrow="Contact us" title="Let’s talk spices">
        Trade, export or private-label enquiries, or a question about a product. Our team replies within one working day.
      </PageHero>

      <section className="container-page grid gap-8 py-14 lg:grid-cols-[1fr_1.35fr]">
        <div className="space-y-4">
          <div className="rounded-[2rem] border border-line bg-white p-7">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <IconBadge icon="pin" />
                <div>
                  <h2 className="font-display font-semibold text-brand-ink">Factory &amp; office</h2>
                  <address className="mt-1 text-sm not-italic leading-relaxed text-muted">
                    {company.legalName}
                    {company.address.lines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                  <a href={mapsLinkUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-chilli-600 underline-offset-4 hover:underline">
                    Get directions
                  </a>
                </div>
              </li>
              {[
                { icon: "phone" as const, title: "Phone", href: company.phone.href, text: company.phone.display },
                { icon: "mail" as const, title: "Email", href: `mailto:${company.email}`, text: company.email },
              ].map((c) => (
                <li key={c.title} className="flex gap-4">
                  <IconBadge icon={c.icon} />
                  <div>
                    <h2 className="font-display font-semibold text-brand-ink">{c.title}</h2>
                    <a href={c.href} className="mt-1 block text-sm text-muted hover:text-chilli-600">{c.text}</a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-line bg-white p-7">
            <h2 className="flex items-center gap-2 font-display font-semibold text-brand-ink">
              <Icon name="clock" className="size-5 text-chilli-600" /> Business hours
            </h2>
            <table className="mt-4 w-full text-sm">
              <tbody>
                {company.hours.map((h) => (
                  <tr key={h.day} className="border-b border-line last:border-0">
                    <th scope="row" className="py-2.5 text-left font-medium text-brand-ink">{h.day}</th>
                    <td className={`py-2.5 text-right tabular-nums ${h.time === "Closed" ? "font-semibold text-chilli-600" : "text-muted"}`}>
                      {h.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-muted">Hours may differ on public holidays.</p>
          </div>
        </div>

        <ContactForm />
      </section>

      <section className="container-page">
        <div className="overflow-hidden rounded-[2rem] border border-line">
          <iframe
            title="Pramukh Food Exports location on Google Maps"
            src={mapsEmbedUrl}
            className="h-[26.25rem] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
