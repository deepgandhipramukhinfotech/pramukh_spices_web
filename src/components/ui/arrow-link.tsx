import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icons";

/** Red text link with a trailing arrow that slides on hover. */
export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 font-display text-sm font-semibold text-chilli-600 hover:gap-3">
      {children} <Icon name="arrow" className="size-4" />
    </Link>
  );
}
