import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadProps = {
  index: string;
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  invert?: boolean;
  action?: ReactNode;
};

export function SectionHead({
  index,
  label,
  title,
  intro,
  className,
  invert = false,
  action,
}: SectionHeadProps) {
  return (
    <div className={cn("border-t pt-6", invert ? "border-paper/20" : "border-line", className)}>
      <div className="flex items-center justify-between gap-4">
        <p
          className={cn(
            "eyebrow flex items-center gap-3",
            invert ? "text-paper/62" : "text-ink/60",
          )}
        >
          <span className={invert ? "text-crimson" : "text-ink"}>{index}</span>
          {label ? (
            <>
              <span
                className={cn("h-px w-6", invert ? "bg-paper/25" : "bg-line-strong")}
              />
              {label}
            </>
          ) : null}
        </p>
        {action}
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2
          className={cn(
            "display text-[clamp(2.1rem,4.4vw,3.9rem)] lg:col-span-7",
            invert ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
        {intro ? (
          <div
            className={cn(
              "lg:col-span-4 lg:col-start-9",
              invert ? "lede lede-light" : "lede",
            )}
          >
            {intro}
          </div>
        ) : null}
      </div>
    </div>
  );
}
