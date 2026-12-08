"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { nav, site, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = height > 0 ? Math.min(y / height, 1) : 0;
      if (progress.current) {
        progress.current.style.transform = `scaleX(${ratio})`;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-line bg-paper transition-colors duration-500",
        )}
      >
        <div className="container-x flex h-18.5 items-center justify-between gap-4 lg:gap-6">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative py-2 text-[0.68rem] font-bold tracking-[0.16em] uppercase transition-colors",
                  isActive(item.href)
                    ? "text-ink"
                    : "text-ink/70 hover:text-ink",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-ink transition-all duration-500",
                    isActive(item.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:+${site.whatsappNumber}`}
              className="hidden text-[0.68rem] font-bold tracking-[0.12em] text-ink/66 transition-colors hover:text-ink xl:block"
            >
              {site.phoneDisplay}
            </a>
            <Link
              href="/contact#book"
              aria-label={site.bookingLabel}
              className="btn btn-primary px-3.5 py-2.5 text-[0.58rem] tracking-widest sm:hidden"
            >
              Book
            </Link>
            <Link
              href="/contact#book"
              className="btn btn-primary hidden px-5 py-3.5 text-[0.6rem] sm:inline-flex"
            >
              {site.bookingLabel}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center border border-line-strong text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
            >
              <span className="flex w-4 flex-col gap-1.25">
                <span className="block h-px w-full bg-current" />
                <span className="block h-px w-full bg-current" />
                <span className="block h-px w-2/3 bg-current" />
              </span>
            </button>
          </div>
        </div>
        <div
          ref={progress}
          className="h-px origin-left scale-x-0 bg-ink"
          aria-hidden="true"
        />
      </header>

      <div
        className={cn(
          "fixed inset-0 z-78 flex flex-col gradient-ink text-paper transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="container-x flex h-18.5 items-center justify-between border-b border-paper/15">
          <Logo tone="paper" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              <path
                d="M2 2l12 12M14 2L2 14"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </button>
        </div>

        <nav
          className="container-x flex flex-1 flex-col justify-center gap-1 py-10"
          aria-label="Mobile"
        >
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-4 border-b border-paper/10 py-3.5"
            >
              <span className="text-[0.6rem] tracking-[0.2em] text-crimson">
                0{i + 1}
              </span>
              <span
                className={cn(
                  "display text-[2.6rem] leading-[0.95] transition-colors",
                  isActive(item.href)
                    ? "text-crimson"
                    : "text-paper group-hover:text-crimson",
                )}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="container-x flex flex-col gap-5 border-t border-paper/15 py-7">
          <Link href="/contact#book" onClick={() => setOpen(false)} className="btn btn-primary w-full">
            {site.bookingLabel}
          </Link>
          <div className="flex flex-wrap items-center justify-between gap-3 text-[0.65rem] tracking-[0.12em] uppercase text-paper/66">
            <a href={`mailto:${site.email}`} className="hover:text-paper">
              {site.email}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-paper"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
