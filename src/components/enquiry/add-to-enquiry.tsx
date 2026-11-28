"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { enquiry, useEnquiry } from "@/lib/enquiry";

/** "Add to enquiry" for one product and pack size. Turns into a link to the list once added. */
export function AddToEnquiry({ slug, size, className = "" }: { slug: string; size: string; className?: string }) {
  const items = useEnquiry();
  const added = items.some((i) => i.slug === slug && i.size === size);

  if (added) {
    return (
      <Link href="/contact#enquiry" className={`btn border-2 border-chilli-600 bg-chilli-50 text-chilli-700 hover:bg-chilli-100 ${className}`}>
        <Icon name="check" className="size-4" /> Added · view list ({items.length})
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => enquiry.add(slug, size)} className={`btn btn-primary ${className}`}>
      <Icon name="plus" className="size-4" /> Add {size} to enquiry
    </button>
  );
}

/** Header link to the enquiry list with a count badge. Hidden while the list is empty. */
export function EnquiryBadge() {
  const items = useEnquiry();
  if (!items.length) return null;
  return (
    <Link
      href="/contact#enquiry"
      aria-label={`Enquiry list, ${items.length} item${items.length === 1 ? "" : "s"}`}
      className="relative inline-flex size-11 items-center justify-center rounded-full border border-line text-brand-ink transition hover:border-chilli-200 hover:text-chilli-600"
    >
      <Icon name="list" className="size-5" />
      <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-chilli-600 px-1 text-[0.6875rem] font-bold leading-5 text-white">
        {items.length}
      </span>
    </Link>
  );
}
