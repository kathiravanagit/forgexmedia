import Link from "next/link";
import { Logo, LogoMark } from "@/components/logo";
import { nav, services, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="gradient-ink relative overflow-hidden text-paper">
      <div className="container-x relative z-10 grid gap-14 py-20 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-crimson">Start here</p>
          <h2 className="display mt-6 max-w-[18ch] text-[clamp(2.5rem,5.2vw,4.75rem)]">
            Let&apos;s make you the name.
          </h2>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact#book" className="btn btn-primary">
              {site.bookingLabel}
              <span className="arrow-move" aria-hidden="true">
                ↗
              </span>
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="btn border-paper/30 text-paper hover:bg-paper hover:text-ink"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6">
          <div>
            <p className="eyebrow text-paper/75">Navigate</p>
            <ul className="mt-5 space-y-2.5 text-[0.9rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/75 transition-colors hover:text-crimson"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-paper/75">Services</p>
            <ul className="mt-5 space-y-2.5 text-[0.85rem]">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-paper/75 transition-colors hover:text-crimson"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-paper/75">Contact</p>
            <ul className="mt-5 space-y-2.5 text-[0.9rem]">
              <li>
                <a
                  href={`tel:+${site.whatsappNumber}`}
                  className="text-paper/75 transition-colors hover:text-crimson"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper/75 transition-colors hover:text-crimson"
                >
                  Email
                </a>
              </li>
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-paper/75 transition-colors hover:text-crimson"
                  >
                    {social.label}
                    {social.href.startsWith("http") ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container-x relative z-10 flex flex-col gap-6 border-t border-paper/15 py-8 md:flex-row md:items-center md:justify-between">
        <Logo tone="paper" />
        <p className="text-[0.68rem] tracking-[0.08em] text-paper/80">
          {site.location}
        </p>
        <p className="text-[0.68rem] tracking-[0.08em] text-paper/80">
          © {site.copyrightYear} {site.legal}. All rights reserved.
        </p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-4 flex select-none items-end justify-center overflow-hidden md:-mt-10"
      >
        <span className="display block bg-linear-to-b from-paper/14 to-paper/0 bg-clip-text text-[12vw] leading-[0.95] tracking-[-0.06em] text-transparent">
          FORGEXMEDIA
        </span>
      </div>

      <div className="pointer-events-none absolute top-0 right-0 h-72 w-72 opacity-[0.08]">
        <LogoMark className="spin-slow h-full w-full text-crimson" />
      </div>
    </footer>
  );
}
