import type { ReactNode } from "react";
import { SplitHeading, type HeadlineLine } from "@/components/split-heading";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  index?: string;
  label: string;
  lines: (HeadlineLine | string)[];
  intro: ReactNode;
  meta?: { label: string; value: string }[];
  className?: string;
};

export function PageHero({
  index,
  label,
  lines,
  intro,
  meta,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("hero-wash border-b border-line", className)}>
      <div className="container-x pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
          {index ? <p className="eyebrow text-ink/80">{index}</p> : null}
          <p
            className={`eyebrow text-ink${index ? "" : " ml-auto"}`}
          >
            {label}
          </p>
        </div>

        <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-12">
          <SplitHeading
            lines={lines}
            className="text-[clamp(2.05rem,6.2vw,5.9rem)] lg:col-span-8"
          />
          <div className="flex flex-col justify-end gap-8 lg:col-span-4">
            <div className="lede">{intro}</div>
            {meta ? (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[0.55rem] tracking-[0.18em] uppercase text-ink/80">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[0.8rem] tracking-[0.02em]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
