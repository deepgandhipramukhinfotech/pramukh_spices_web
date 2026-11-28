import Link from "next/link";
import { Sunburst } from "@/components/ui/sunburst";

export default function NotFound() {
  return (
    <section className="container-page py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_140%_at_85%_0%,#f22d3a_0%,#c8161f_40%,#6e0b10_100%)] px-8 py-16 text-center text-white sm:py-24">
        <Sunburst color="#fff" rays={20} className="pointer-events-none absolute left-1/2 top-1/2 size-[48rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]" />
        <div className="relative">
          <p className="eyebrow-light">Error 404</p>
          <h1 className="mx-auto mt-4 max-w-xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">This page has spilled out of the pack</h1>
          <p className="mx-auto mt-4 max-w-md text-lg text-white/85">
            The link may be old or mistyped. Our spices are still right where you left them.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/products" className="btn btn-light">
              Browse products
            </Link>
            <Link href="/" className="btn border border-white/50 text-white hover:bg-white/10">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
