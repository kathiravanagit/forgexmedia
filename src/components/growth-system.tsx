"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Eye, Target, Users, Edit, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

const NODES = [
  { label: "Positioning", Icon: Target },
  { label: "Brand visibility", Icon: Eye },
  { label: "Performance ads", Icon: ArrowRight },
  { label: "Leads", Icon: Users },
  { label: "Brand & content", Icon: Edit },
  { label: "Conversion site", Icon: Monitor },
] as const satisfies {
  label: string;
  Icon: React.ComponentType<import("lucide-react").LucideProps>;
}[];

function NodeIcon({ Icon }: { Icon: React.ComponentType<import("lucide-react").LucideProps> }) {
  return (
    <span className="flex items-center justify-center size-5 shrink-0 text-cream">
      <Icon size={14} strokeWidth={1.5} />
    </span>
  );
}

function CornerTick({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "absolute block size-2 border border-red border-t-0 border-l-0",
        className
      )}
    />
  );
}

export function GrowthSystem({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-line bg-cream text-charcoal",
        className ?? ""
      )}
    >
      {/* Top header bar */}
      <div className="flex items-center justify-between border-b border-line px-3 py-2.5 sm:px-6 sm:py-4">
        <span className="text-[0.5rem] sm:text-[0.6rem] tracking-[0.2em] uppercase text-charcoal font-bold">
          One Team
        </span>
        <span className="text-[0.5rem] sm:text-[0.6rem] tracking-[0.2em] uppercase text-charcoal/50">
          Forgexmedia
        </span>
      </div>

      {/* Main content: hub + node grid */}
      <div className="grid grid-cols-1 gap-3 p-3 sm:gap-6 sm:p-6 md:grid-cols-2">
        {/* Hub card */}
        <Card className="gradient-card text-cream border-none shadow-[4px_4px_0_#c8102e] relative animate-[card-enter_0.7s_ease-out_both]">
          <CornerTick className="top-0 left-0" />
          <CornerTick className="bottom-0 right-0" />
          <CardContent className="p-4 sm:p-6 md:p-8 flex flex-col justify-between gap-4 h-full min-h-[180px] sm:min-h-[220px] md:min-h-[300px]">
            <div>
              <p className="text-[0.5rem] sm:text-[0.55rem] tracking-[0.25em] uppercase text-red mb-2 sm:mb-3">
                Built around
              </p>
              <h2 className="text-[clamp(1.2rem,3.2vw,2.2rem)] font-bold leading-[1.05] text-cream">
                Your business
                <br />
                goals
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:gap-3 text-[0.5rem] sm:text-[0.58rem] tracking-[0.18em] uppercase text-cream/60 border-t border-line-cream pt-3 sm:pt-4">
              <div className="flex flex-col">
                <span className="text-cream font-bold text-xs sm:text-sm">Founded</span>
                <span>2026</span>
              </div>
              <div className="flex flex-col">
                <span className="text-cream font-bold text-xs sm:text-sm">Team</span>
                <span>Six</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Node grid: 2 cols on mobile with compact cards */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 h-full">
          {NODES.map((node, i) => (
            <Card
              key={node.label}
              className={cn(
                "gradient-card text-cream border border-line-cream hover:border-red/40 transition-all duration-300 hover:shadow-[2px_2px_0_#c8102e] animate-[card-enter_0.6s_ease-out_both] overflow-visible",
                i % 2 === 0 ? "shadow-[2px_2px_0_#c8102e]" : ""
              )}
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <CardContent className="px-2 py-3 sm:p-4 flex flex-col items-center justify-center gap-1.5 sm:gap-2 h-full min-h-[90px] sm:min-h-[110px]">
                <NodeIcon Icon={node.Icon} />
                <span className="text-[0.6rem] sm:text-[0.75rem] font-bold text-center leading-tight text-cream break-words w-full">
                  {node.label}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer pipeline */}
      <div className="border-t border-line px-3 py-2.5 sm:px-6 sm:py-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.45rem] sm:text-[0.5rem] tracking-[0.16em] uppercase text-charcoal/50">
          <span>Strategy</span>
          <span className="text-charcoal">→</span>
          <span>Content</span>
          <span className="text-charcoal">→</span>
          <span>Production</span>
          <span className="text-charcoal">→</span>
          <span>Growth</span>
        </div>
      </div>
    </div>
  );
}
