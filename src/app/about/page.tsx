import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { CountUp } from "@/components/count-up";
import { GrowthSystem } from "@/components/growth-system";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import Footer from "@/components/footer";
import { site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Forgexmedia is a digital marketing and personal branding studio in Pondicherry. Strategy, content and measurement under one roof.",
};

const principles = [
  {
    n: "01",
    t: "Say the true thing.",
    b: "A position built on a claim you cannot defend is a liability. We would rather find the sharper truth and build from there.",
  },
  {
    n: "02",
    t: "Taste is a strategy.",
    b: "How the work looks changes how it is priced. Craft is not decoration; it is part of the commercial argument.",
  },
  {
    n: "03",
    t: "Fewer, better.",
    b: "One strong piece beats four forgettable ones. We would rather ship less and have all of it hold up.",
  },
  {
    n: "04",
    t: "Show the work.",
    b: "No mystery, no theatre. You see drafts, cuts, numbers and the reasoning behind each decision.",
  },
  {
    n: "05",
    t: "Leave it stronger.",
    b: "The engagement should leave you with assets, systems and a point of view you can run without us.",
  },
];

const areas = [
  {
    role: "Strategy & positioning",
    b: "Runs the diagnosis, the narrative and the plan. Your main point of contact.",
  },
  {
    role: "Creative direction",
    b: "Owns the visual world: art direction, shoot concepts and how the brand shows up frame by frame.",
  },
  {
    role: "Content & production",
    b: "Posts, videos, edits, sound and motion - the work that actually gets published.",
  },
  {
    role: "Growth & analytics",
    b: "Paid media, measurement and the monthly read on what to double down on.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="04 / About"
        label="The studio"
        lines={[
          "We build brands",
          { text: "people remember.", accent: true },
        ]}
        intro="Forgexmedia is a digital marketing and personal branding studio in Pondicherry. We work with founders and experts who have earned the right to be known - and want their online presence to catch up with the business."
        meta={[
          { label: "Founded", value: "2026" },
          { label: "Team", value: "Six" },
          { label: "Clients", value: "Five active" },
          { label: "Working", value: "Pondicherry" },
        ]}
      />

      {/* Statement + system diagram */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <GrowthSystem className="w-full" />
          </Reveal>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="eyebrow text-ink">A note from the studio</p>
              <p className="display mt-6 text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.18]">
                Most agencies sell you output. We would rather sell you a
                position - then make the output impossible to ignore.
              </p>
              <div className="mt-7 space-y-5 text-[0.92rem] leading-[1.8] text-ink/70">
                <p>
                  Forgexmedia began with a simple frustration: talented founders
                  were publishing constantly and still being described by their
                  job title. The content was not the problem. The absence of a
                  clear, defensible point of view was.
                </p>
                <p>
                  So we built the studio backwards. Strategy first, then
                  production, then measurement. One team carries the idea from
                  the first workshop to the final edit, which is why the work
                  tends to sound like one person rather than five vendors.
                </p>
                <p>
                  We keep the team small on purpose. It is the only way we have
                  found to keep the craft high and the promises honest.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
                <span className="h-9 w-9 bg-crimson" aria-hidden="true" />
                <div>
                  <p className="text-[0.78rem]">The Forgexmedia studio</p>
                  <p className="text-[0.62rem] tracking-[0.1em] uppercase text-ink/58">
                    Strategy · Content · Growth
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-paper">
        <div className="container-x grid grid-cols-2 gap-y-9 py-12 md:grid-cols-3 md:gap-y-0 md:py-14">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.05}
              className={i === 0 ? "md:pr-8" : "border-l border-line pl-5 md:px-8"}
            >
              <p className="display text-[clamp(2rem,3.6vw,3rem)] leading-none">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2.5 text-[0.68rem] tracking-[0.12em] uppercase">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead
            index="01"
            label="Principles"
            title="Five rules we keep."
            intro="They are not values on a wall. They are the reasons we turn down work, redo edits and occasionally tell clients the truth they did not ask for."
          />
        </Reveal>

        <div className="mt-12 border-t border-line">
          {principles.map((item, i) => (
            <Reveal key={item.n} delay={i * 0.04}>
              <div className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:items-baseline md:gap-8 md:py-7">
                <span className="text-[0.6rem] tracking-[0.18em] text-ink md:col-span-1">
                  {item.n}
                </span>
                <h3 className="display text-[1.3rem] md:col-span-4 md:text-[1.5rem]">
                  {item.t}
                </h3>
                <p className="text-[0.86rem] leading-[1.75] text-ink/66 md:col-span-6 md:col-start-7">
                  {item.b}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Areas of work */}
      <section className="gradient-ink text-paper">
        <div className="container-x py-20 md:py-28">
          <Reveal>
            <SectionHead
              index="02"
              label="How we are set up"
              title="Four areas. One short chain."
              intro="The work moves between these four areas without an account layer in between."
              invert
            />
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((member, i) => (
              <Reveal key={member.role} delay={i * 0.05}>
                <div className="border-t border-paper/20 pt-4">
                  <p className="text-[0.55rem] tracking-[0.18em] text-crimson">
                    0{i + 1}
                  </p>
                  <h3 className="display mt-3 text-[1.1rem] leading-snug">
                    {member.role}
                  </h3>
                  <p className="mt-3 text-[0.8rem] leading-[1.75] text-paper/62">
                    {member.b}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team note */}
      <section className="container-x py-20 md:py-24">
        <Reveal className="flex flex-wrap items-center justify-between gap-6 border-b border-line pb-8">
          <p className="max-w-xl text-[1.05rem] leading-[1.75] text-ink/72">
            Want the longer version? Ask us on the call - we will happily talk
            about what we are good at and what we are not.
          </p>
          <Link
            href="/contact#book"
            className="link-underline text-[0.66rem] tracking-[0.16em] uppercase"
          >
            {site.bookingLabel} <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </section>

      <CtaBand kicker="Work with us" title="A short list. A long relationship." />
      <Footer />
    </>
  );
}
