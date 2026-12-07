import Link from "next/link";
import type { Service } from "@/lib/site";

export function ServiceIndex({ services }: { services: Service[] }) {
  return (
    <ul className="border-t border-line">
      {services.map((service) => (
        <li key={service.slug} className="border-b border-line">
          <Link
            href={`/services#${service.slug}`}
            className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 py-5 md:grid-cols-[3.5rem_1.5fr_1fr_auto] md:gap-x-8 md:py-7"
          >
            <span className="text-[0.62rem] tracking-[0.18em] text-ink transition-transform duration-500 group-hover:-translate-y-1">
              {service.n}
            </span>
            <span className="display text-[1.55rem] leading-[1.05] transition-transform duration-500 ease-out group-hover:translate-x-1.5 md:text-[2.15rem]">
              {service.title}
            </span>
            <span className="col-span-2 text-[0.8rem] leading-relaxed text-ink/62 md:col-span-1 md:text-[0.84rem]">
              {service.tagline}
            </span>
            <span className="col-start-3 row-start-1 flex h-9 w-9 items-center justify-center border border-line text-ink/70 transition-all duration-300 group-hover:border-crimson group-hover:bg-crimson group-hover:text-paper md:col-start-auto md:row-start-auto">
              <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
                <path
                  d="M3 13L13 3M5 3h8v8"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
