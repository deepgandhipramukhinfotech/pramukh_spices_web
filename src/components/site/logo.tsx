import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "h-12 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Pramukh Spices home" className="inline-flex shrink-0">
      <Image
        src="/brand/pramukh-logo.svg"
        alt="Pramukh - Quality Means Everything"
        width={2944}
        height={1841}
        unoptimized
        className={className}
      />
    </Link>
  );
}
