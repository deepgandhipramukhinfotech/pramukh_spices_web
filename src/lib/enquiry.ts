"use client";

import { useSyncExternalStore } from "react";

/**
 * Enquiry list: products and pack sizes a visitor wants to ask about.
 * Works like a cart without prices. Kept in localStorage so it survives
 * page loads, and shared between every component through one small store.
 */
export type EnquiryItem = { slug: string; size: string };

const KEY = "pramukh-enquiry";
const EMPTY: EnquiryItem[] = [];
let items: EnquiryItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      items = parsed.filter((i): i is EnquiryItem => typeof i?.slug === "string" && typeof i?.size === "string");
    }
  } catch {
    items = EMPTY;
  }
}

function save(next: EnquiryItem[]) {
  items = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked (private mode): the list still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    l();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

function snapshot() {
  load();
  return items;
}

export const enquiry = {
  add(slug: string, size: string) {
    load();
    if (items.some((i) => i.slug === slug && i.size === size)) return;
    save([...items, { slug, size }]);
  },
  remove(slug: string, size: string) {
    load();
    save(items.filter((i) => !(i.slug === slug && i.size === size)));
  },
  clear() {
    save([]);
  },
};

export function useEnquiry() {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}
