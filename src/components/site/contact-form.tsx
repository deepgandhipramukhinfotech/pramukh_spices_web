"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PackVisual } from "@/components/product/pack-visual";
import { Icon, WhatsAppIcon } from "@/components/ui/icons";
import { getProduct } from "@/data/products";
import { whatsappUrl } from "@/data/site";
import { enquiry, useEnquiry, type EnquiryItem } from "@/lib/enquiry";

const topics = ["Trade / distributor enquiry", "Export enquiry", "Private labelling", "Product question", "Other"];

const describe = (list: EnquiryItem[]) =>
  list
    .map((i) => {
      const p = getProduct(i.slug);
      return p ? `${p.name} (${i.size})` : null;
    })
    .filter(Boolean)
    .join(", ");

/**
 * Static enquiry form. Not connected to a backend yet: on submit it shows a
 * confirmation only. Wire `onSubmit` to an API route or email service later.
 * Products in the visitor's enquiry list are shown above the fields and sent
 * with the message.
 */
export function ContactForm() {
  const items = useEnquiry();
  const [sent, setSent] = useState<{ name: string; products: string } | null>(null);

  // Old links (/contact?product=<slug>&size=<size>) add that product to the list.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("product");
    const product = slug ? getProduct(slug) : undefined;
    if (product) enquiry.add(product.slug, params.get("size") ?? product.sizes[0]);
  }, []);

  if (sent) {
    const followUp = `Hello, I am ${sent.name}. I just sent an enquiry on your website${sent.products ? ` for ${sent.products}` : ""}.`;
    return (
      <div className="flex flex-col items-center rounded-[2rem] border border-line bg-white p-8 text-center sm:p-12">
        <span className="flex size-16 items-center justify-center rounded-full bg-chilli-50 text-chilli-600">
          <Icon name="check" className="size-8" />
        </span>
        <p className="mt-5 font-display text-2xl font-bold text-brand-ink">Thank you, {sent.name}</p>
        <p className="mt-2 max-w-md text-muted">
          Your enquiry has reached our team. We reply within <strong className="text-brand-ink">1 working day</strong>, by email or phone.
        </p>
        {sent.products && <p className="mt-4 max-w-md text-sm text-brand-ink/80">Products: {sent.products}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={whatsappUrl(followUp)} target="_blank" rel="noreferrer" className="btn bg-[#25d366] text-white hover:bg-[#1fbd5a]">
            <WhatsAppIcon className="size-4" /> Follow up on WhatsApp
          </a>
          <Link href="/products" className="btn btn-outline">
            Browse more products
          </Link>
        </div>
        <button type="button" onClick={() => setSent(null)} className="mt-6 font-display text-sm font-semibold text-chilli-600 underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = "mt-1.5 w-full rounded-2xl border border-line bg-cream px-4 py-3 text-sm outline-none transition focus:border-chilli-600 focus:bg-white";
  const label = "block text-sm font-medium text-brand-ink";

  return (
    <form
      id="enquiry"
      className="grid scroll-mt-32 gap-5 rounded-[2rem] border border-line bg-white p-6 sm:grid-cols-2 sm:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setSent({ name: String(data.get("name") ?? "").trim().split(" ")[0] || "there", products: describe(items) });
        enquiry.clear();
      }}
    >
      <h2 className="font-display text-2xl font-bold text-brand-ink sm:col-span-2">Send us an enquiry</h2>

      <div className="sm:col-span-2">
        <p className="text-sm font-medium text-brand-ink">
          Your enquiry list <span className="text-muted">({items.length})</span>
        </p>
        {items.length ? (
          <ul className="mt-2 max-h-[17.5rem] divide-y divide-line overflow-y-auto overscroll-contain rounded-2xl border border-line">
            {items.map((i) => {
              const p = getProduct(i.slug);
              if (!p) return null;
              return (
                <li key={`${i.slug}-${i.size}`} className="flex items-center gap-3 p-3">
                  <div className="h-14 w-10 shrink-0">
                    <PackVisual product={p} sizes="40px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link href={`/products/${p.slug}`} className="block truncate text-sm font-semibold text-brand-ink hover:text-chilli-600">
                      {p.name}
                    </Link>
                    <p className="text-xs tabular-nums text-muted">{i.size}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => enquiry.remove(i.slug, i.size)}
                    aria-label={`Remove ${p.name} ${i.size}`}
                    className="flex size-8 items-center justify-center rounded-full text-muted transition hover:bg-chilli-50 hover:text-chilli-600"
                  >
                    <Icon name="close" className="size-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-2 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-muted">
            No products added yet.{" "}
            <Link href="/products" className="font-semibold text-chilli-600 underline-offset-4 hover:underline">
              Browse products
            </Link>{" "}
            and use &ldquo;Add to enquiry&rdquo;, or just write below.
          </p>
        )}
        <input type="hidden" name="products" value={describe(items)} />
      </div>

      <label className={label} htmlFor="cf-name">
        Full name
        <input id="cf-name" name="name" required autoComplete="name" className={field} />
      </label>
      <label className={label} htmlFor="cf-company">
        Company <span className="text-muted">(optional)</span>
        <input id="cf-company" name="company" autoComplete="organization" className={field} />
      </label>
      <label className={label} htmlFor="cf-email">
        Email
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className={label} htmlFor="cf-phone">
        Phone
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`} htmlFor="cf-topic">
        Enquiry type
        <select id="cf-topic" name="topic" className={field} defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`} htmlFor="cf-message">
        Message
        <textarea
          id="cf-message"
          name="message"
          required={!items.length}
          rows={5}
          placeholder={items.length ? "Quantities, destination country, or anything else we should know" : "Products, pack sizes, quantities and destination country"}
          className={field}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full px-8 py-3.5 sm:w-auto">
          Send enquiry{items.length ? ` for ${items.length} product${items.length === 1 ? "" : "s"}` : ""}
        </button>
        <p className="text-xs text-muted">We reply within 1 working day.</p>
      </div>
    </form>
  );
}
