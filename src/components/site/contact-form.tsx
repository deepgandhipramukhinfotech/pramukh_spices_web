"use client";

import { useEffect, useRef, useState } from "react";
import { getProduct } from "@/data/products";

const topics = ["Trade / distributor enquiry", "Export enquiry", "Private labelling", "Product question", "Other"];

/**
 * Static enquiry form. Not connected to a backend yet: on submit it shows a
 * confirmation only. Wire `onSubmit` to an API route or email service later.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Pre-fill when arriving from a product page (/contact?product=<slug>).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("product");
    const size = params.get("size");
    const product = slug ? getProduct(slug) : undefined;
    if (product && messageRef.current && !messageRef.current.value) {
      messageRef.current.value = `I would like details and pricing for Pramukh ${product.name} (${size ?? product.sizes.join(", ")}).`;
    }
  }, []);

  if (sent) {
    return (
      <div className="rounded-[2rem] border border-line bg-white p-10 text-center">
        <p className="font-display text-2xl font-bold text-brand-ink">Thank you</p>
        <p className="mt-2 text-muted">We have your enquiry and will reply within one working day.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 font-display text-sm font-semibold text-chilli-600 underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = "mt-1.5 w-full rounded-2xl border border-line bg-cream px-4 py-3 text-sm outline-none transition focus:border-chilli-600 focus:bg-white";
  const label = "block text-sm font-medium text-brand-ink";

  return (
    <form
      className="grid gap-5 rounded-[2rem] border border-line bg-white p-6 sm:grid-cols-2 sm:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <h2 className="font-display text-2xl font-bold text-brand-ink sm:col-span-2">Send us an enquiry</h2>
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
          required
          rows={5}
          ref={messageRef}
          placeholder="Products, pack sizes, quantities and destination country"
          className={field}
        />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full px-8 py-3.5 sm:w-auto">
          Send enquiry
        </button>
      </div>
    </form>
  );
}
