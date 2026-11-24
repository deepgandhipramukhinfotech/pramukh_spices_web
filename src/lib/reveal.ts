import type { CSSProperties } from "react";

/** Delay (ms) before a `data-reveal` element animates in. */
export const revealDelay = (ms: number) => ({ "--d": ms }) as CSSProperties;

/** Delay for the nth item of a revealed list. */
export const stagger = (i: number) => revealDelay(i * 110);
