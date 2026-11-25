"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Id given to the "hidden until revealed" animation, so it can always be found and cancelled. */
const HOLD = "reveal-hold";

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
 *
 * Next.js keeps pages you leave in the DOM (hidden by React's <Activity>) and
 * shows them again when you come back. So this runs once for the whole visit:
 * one IntersectionObserver, and the hidden state lives on the element itself
 * (an animation with id HOLD), never in per-page memory that could be lost
 * while an element is still hidden.
 */
export function RevealObserver() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealed = new WeakSet<Element>();

    const holdOf = (el: Element) => el.getAnimations().filter((a) => a.id === HOLD);
    const release = (el: Element) => holdOf(el).forEach((a) => a.cancel());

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
    const hide = (el: HTMLElement) => {
      if (holdOf(el).length) return;
      const from = el.dataset.reveal === "clip" ? { clipPath: "inset(14% 10% 14% 10% round 2rem)" } : { opacity: 0 };
      el.animate([from, from], { duration: 1, fill: "forwards", id: HOLD });
    };

    const reveal = (el: HTMLElement) => {
      revealed.add(el);
      release(el);
      const variant = el.dataset.reveal ?? "";
      const delay = Number(getComputedStyle(el).getPropertyValue("--d")) || 0;
      if (variant === "clip") {
        el.animate([{ clipPath: "inset(14% 10% 14% 10% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)" }], {
          duration: 1400,
          delay,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "backwards",
        });
      } else {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay, easing: EASE, fill: "backwards" });
        el.animate(MOTION[variant] ?? MOTION[""], { duration: 1000, delay, easing: EASE, fill: "backwards" });
      }
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
      if (el.dataset.count) countUp(el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          if (!revealed.has(e.target)) reveal(e.target as HTMLElement);
        }
      },
      // threshold 0: very tall elements must still reveal as soon as they enter.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const seen = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (reduce) {
          revealed.add(el);
          return;
        }
        const r = el.getBoundingClientRect();
        const laidOut = r.width > 0 || r.height > 0;
        // Anything already on screen when first seen (page load or client
        // navigation) has been painted: never hide it, or it would blink.
        if (laidOut && r.top < window.innerHeight && r.bottom > 0) {
          revealed.add(el);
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
      // Never leave anything hidden behind if this ever unmounts.
      document.querySelectorAll("[data-reveal]").forEach(release);
    };
  }, []);

  return null;
}
