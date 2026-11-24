"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Movement for each `data-reveal` variant. Opacity is handled separately. */
const MOTION: Record<string, Keyframe[]> = {
  "": [{ translate: "0 36px" }, { translate: "0 0" }],
  left: [{ translate: "-56px 0" }, { translate: "0 0" }],
  right: [{ translate: "56px 0" }, { translate: "0 0" }],
  scale: [{ scale: "0.9" }, { scale: "1" }],
};

/**
 * One observer for the whole site. Any element with `data-reveal` animates in
 * the first time it scrolls into view. Add `style={{ "--d": 120 }}` to delay
 * by milliseconds. Elements with `data-count="123"` count up when revealed.
 *
 * Uses the Web Animations API instead of adding classes or attributes, so it
 * never changes markup React is hydrating (no hydration mismatches), and the
 * movement uses `fill: "backwards"` so hover transforms keep working after.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = new WeakSet<Element>();

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix ?? "";
      if (!Number.isFinite(target) || reduce) return;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        el.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 3)))}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // Start state is applied here, by script, never by CSS: if JavaScript
    // fails to load, every section simply stays visible.
    const holds = new WeakMap<Element, Animation>();
    const hide = (el: HTMLElement) => {
      const from = el.dataset.reveal === "clip" ? { clipPath: "inset(14% 10% 14% 10% round 2rem)" } : { opacity: 0 };
      holds.set(el, el.animate([from, from], { duration: 1, fill: "forwards" }));
    };

    const reveal = (el: HTMLElement) => {
      holds.get(el)?.cancel();
      const variant = el.dataset.reveal ?? "";
      const delay = Number(getComputedStyle(el).getPropertyValue("--d")) || 0;
      if (variant === "clip") {
        el.animate([{ clipPath: "inset(14% 10% 14% 10% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)" }], {
          duration: 1400,
          delay,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "both",
        });
      } else {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay, easing: EASE, fill: "both" });
        el.animate(MOTION[variant] ?? MOTION[""], { duration: 1000, delay, easing: EASE, fill: "backwards" });
      }
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
      if (el.dataset.count) countUp(el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || done.has(e.target)) continue;
          done.add(e.target);
          io.unobserve(e.target);
          if (!reduce) reveal(e.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    const seen = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (seen.has(el) || done.has(el)) return;
        seen.add(el);
        if (reduce) return;
        const r = el.getBoundingClientRect();
        // Anything already on screen when first seen (page load or client
        // navigation) has been painted: never hide it, or it would blink.
        if (r.top < window.innerHeight && r.bottom > 0) {
          done.add(el);
          return;
        }
        hide(el);
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
