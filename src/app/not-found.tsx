import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="hero-wash flex min-h-[70vh] items-center border-b border-line">
      <div className="container-x grid w-full gap-10 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3 text-ink">
            <LogoMark className="h-3 w-3" /> 404 - Not found
          </p>
          <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5.4rem)]">
            This page never
            <br />
            made the edit.
          </h1>
          <p className="lede mt-6 max-w-md">
            The link is broken or the page has moved. The services and the
            contact form are both still where you left them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              Back to home
            </Link>
            <Link href="/contact#book" className="btn btn-ghost">
              {site.bookingLabel}
            </Link>
          </div>
        </div>
        <div className="flex items-end justify-end lg:col-span-5">
          <span className="display bg-gradient-to-b from-ink/20 to-ink/0 bg-clip-text text-[10rem] leading-none text-transparent md:text-[15rem]">
            404
          </span>
        </div>
      </div>
    </section>
  );
}
