"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, nav } from "@/data/site";
import { Logo } from "./logo";
import { EnquiryBadge } from "@/components/enquiry/add-to-enquiry";

export function SiteHeader() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Menu closes on navigation because it is tied to the path it was opened on.
  const open = openFor === pathname;

  // Hide while scrolling down the page, slide back in as soon as the visitor scrolls up.
  useEffect(() => {
    // The header only flips after 24px of travel from the furthest point in
    // the current direction, so trackpad wobble and mobile bounce never make
    // it flicker in and out.
    let anchorY = window.scrollY;
    let isHidden = false;
    let frame = 0;
    const set = (h: boolean) => {
      isHidden = h;
      setHidden(h);
    };
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 8);
      if (y < 160) {
        if (isHidden) set(false);
        anchorY = y;
      } else if (isHidden) {
        if (y > anchorY) anchorY = y;
        else if (anchorY - y > 24) {
          set(false);
          anchorY = y;
        }
      } else {
        if (y < anchorY) anchorY = y;
        else if (y - anchorY > 24) {
          set(true);
          anchorY = y;
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Show the header again on navigation and while the mobile menu is open.
  const isHidden = hidden && !open;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-40 [view-transition-name:site-header] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform focus-within:translate-y-0 ${isHidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="bg-chilli-700 text-[0.8125rem] text-white/90">
        <div className="container-page flex h-9 items-center justify-between gap-4">
          <p className="truncate">
            <span className="font-semibold text-haldi-300">Since {company.since}</span>
            <span className="mx-2 opacity-50">|</span>
            Manufacturer &amp; exporter of Indian spices
          </p>
          <a href={company.phone.href} className="hidden shrink-0 hover:text-white sm:block">
            {company.phone.display}
          </a>
        </div>
      </div>

      <div
        className={`border-b bg-cream/95 backdrop-blur transition-shadow ${
          scrolled ? "border-line shadow-[0_6px_24px_-12px_rgb(92_10_15/0.25)]" : "border-transparent"
        }`}
      >
        <div className="container-page flex h-18 items-center justify-between gap-6">
          <Logo className="h-12 w-auto sm:h-14" />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 font-display text-[0.9375rem] font-medium transition-colors ${
                      isActive(item.href) ? "text-chilli-600" : "text-brand-ink hover:text-chilli-600"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-chilli-600" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <EnquiryBadge />
            <Link
              href="/contact"
              className="hidden rounded-full bg-chilli-600 px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-chilli-700 sm:inline-flex"
            >
              Trade enquiry
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenFor(open ? null : pathname)}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line lg:hidden">
            <ul className="container-page flex flex-col py-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-xl px-3 py-3 font-display text-base font-medium ${
                      isActive(item.href) ? "bg-chilli-50 text-chilli-600" : "text-brand-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
