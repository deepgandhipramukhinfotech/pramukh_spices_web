import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Certifications } from "@/components/site/certifications";
import { IconBadge } from "@/components/ui/icon-badge";
import { Icon, type IconName } from "@/components/ui/icons";
import { PageHero, SectionHeading } from "@/components/ui/section-heading";
import { Sunburst } from "@/components/ui/sunburst";
import { featuredProducts, products } from "@/data/products";
import { company } from "@/data/site";
import { PACK_SIZE } from "@/lib/media";
import { stagger } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "About Us",
  description: `${company.legalName}: manufacturer, exporter and supplier of premium Indian spices from Vadodara since ${company.since}.`,
};

const reasons = [
  { title: "Wide product range", body: "Spices, masalas and whole spices in pack sizes from 50 g to 5 kg, to meet the needs of homes, stores and importers." },
  { title: "Premium raw materials", body: "Only the finest raw spice, sourced from trusted growers and suppliers in India’s spice belts." },
  { title: "Hygienically processed", body: "Processed in advanced facilities under strict hygiene and food safety standards." },
  { title: "Consistent taste & quality", body: "Every batch is produced under strict quality control, so each pack tastes like the last." },
  { title: "Advanced processing", body: "Coldpress grinding keeps natural colour, aroma and essential oils in the spice." },
  { title: "International export standards", body: "Manufactured to meet global food safety and export documentation requirements." },
  { title: "ISO certified quality assurance", body: "Produced under an internationally recognised quality management system." },
  { title: "Trusted business partner", body: "Long-term partnerships built on reliable service, fair pricing and on-time delivery." },
  { title: "Customer-focused service", body: "Responsive support for distributors, retailers and private-label buyers." },
];

const values: { icon: IconName; title: string }[] = [
  { icon: "leaf", title: "Purity" },
  { icon: "snow", title: "Freshness" },
  { icon: "shield", title: "100% Hygiene" },
  { icon: "medal", title: "Trusted Quality" },
  { icon: "globe", title: "Global Export" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero image="/images/golden-spices.webp" eyebrow="About Pramukh" title="“Pramukh” means leader. We lead with quality.">
        Since {company.since}, {company.legalName} has brought the true taste of Indian spices to kitchens across India
        and around the world.
      </PageHero>

      {/* Story */}
      <section className="container-page grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div data-reveal="left" className="space-y-5 text-lg leading-relaxed text-brand-ink/80">
          <p className="eyebrow">Our story</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            Born in Gujarat, trusted around the world
          </h2>
          <p>
            Pramukh began in {company.since} in Vadodara with a simple belief: the spice in the pack should taste exactly like
            the spice in the field. That meant buying better raw material, cleaning it properly and grinding it without
            burning away its aroma.
          </p>
          <p>
            Today {company.legalName} is a leading manufacturer, exporter and supplier of premium food products. Our range has
            grown to more than {products.length} spices, from everyday haldi and jeera to regional masalas like Kathiyawadi
            kadhi and Surti undhiyu, and whole spices like Shahi jeera and Spanish saffron.
          </p>
          <p>
            Families in India and importers in {company.exportMarkets.slice(0, -1).join(", ")} and{" "}
            {company.exportMarkets.at(-1)} choose Pramukh for one reason: <strong className="text-chilli-600">{company.tagline}.</strong>
          </p>
        </div>
        <div data-reveal="clip" className="relative mx-auto aspect-[4/3.4] w-full max-w-xl overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_100%,#f7b928,#e9a21b_45%,#c8161f_100%)]">
          <Sunburst color="#fff" rays={20} className="absolute inset-0 size-full opacity-25" />
          <Image src="/images/spices-spread.webp" alt="" width={1400} height={1302} sizes="560px" className="absolute left-1/2 top-[8%] w-[78%] -translate-x-1/2 opacity-90" />
          <div className="absolute inset-x-0 bottom-[6%] flex items-end justify-center">
            {featuredProducts.slice(0, 5).map((p, i) => (
              <Image
                key={p.slug}
                src={p.images!.front}
                alt={`Pramukh ${p.name}`}
                {...PACK_SIZE}
                sizes="180px"
                className={`-mx-[3%] aspect-[995/1400] h-auto shrink-0 object-contain drop-shadow-[0_16px_18px_rgb(0_0_0/0.35)] ${i === 2 ? "z-20 w-[30%]" : i === 1 || i === 3 ? "z-10 w-[25%]" : "w-[21%]"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-blush py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            { icon: "medal" as const, title: "Our mission", body: "To deliver authentic Indian food products with superior quality, freshness and customer satisfaction." },
            { icon: "globe" as const, title: "Our vision", body: "To become a globally recognised leader in food manufacturing and exports through innovation, quality and trust." },
          ].map((m, i) => (
            <div key={m.title} data-reveal style={stagger(i)} className="rounded-[2rem] border border-line bg-white p-8 sm:p-10">
              <IconBadge icon={m.icon} size="lg" />
              <h2 className="mt-6 font-display text-2xl font-bold text-brand-ink">{m.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quality wheel */}
      <section className="container-page py-20 text-center">
        <SectionHeading eyebrow="What we stand for" title="Quality means everything" align="center">
          Five promises behind every Pramukh pack.
        </SectionHeading>
        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-5">
          {values.map((v, i) => (
            <li key={v.title} data-reveal="scale" style={stagger(i)} className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-white p-6">
              <IconBadge icon={v.icon} size="lg" tone="soft" />
              <span className="font-display text-sm font-semibold text-brand-ink">{v.title}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Why choose */}
      <section className="bg-brand-ink py-20 text-white">
        <div className="container-page">
          <SectionHeading tone="dark" eyebrow="Why choose Pramukh" title="A spice partner you can build a business on" />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <li key={r.title} data-reveal style={stagger(i % 3)} className="bg-brand-ink p-7">
                <h3 className="font-display text-lg font-semibold text-haldi-300">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Certifications */}
      <section className="container-page py-20">
        <SectionHeading eyebrow="Certificates & memberships" title="Certified for India and the world">
          Our facility and processes are certified and registered with Indian and international food safety bodies.
        </SectionHeading>
        <Certifications variant="cards" />
      </section>

      {/* Export */}
      <section className="container-page">
        <div data-reveal="scale" className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_140%_at_100%_0%,#f22d3a,#c8161f_45%,#6e0b10)] p-8 text-white sm:p-14">
          <Sunburst color="#fff" rays={20} className="absolute -right-40 -top-40 size-[40rem] opacity-15" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow-light">Global export presence</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Your trusted partner for authentic Indian products
              </h2>
              <p className="mt-4 text-lg text-white/85">
                We serve global markets with products that reflect the true taste of India, with export documentation,
                private labelling and container-load supply.
              </p>
              <Link href="/contact" className="btn btn-light mt-8">
                Talk to our export team
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {company.exportMarkets.map((m) => (
                <li key={m} className="flex items-center gap-3 rounded-2xl bg-white/10 p-5 backdrop-blur">
                  <Icon name="pin" className="size-6 text-haldi-300" />
                  <span className="font-display text-lg font-semibold">{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
