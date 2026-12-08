import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { CountUp } from "@/components/count-up";
import { GrowthSystem } from "@/components/growth-system";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { ServiceIndex } from "@/components/service-index";
import { SplitHeading } from "@/components/split-heading";
import Footer from "@/components/footer";
import { LogoMark } from "@/components/logo";
import {
  differentiators,
  services,
  site,
  stats,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-wash relative overflow-hidden border-b border-line">
        <div className="container-x pt-10 pb-16 md:pt-14 md:pb-24">
          <div className="flex items-center justify-between gap-4 text-[0.6rem] tracking-[0.2em] uppercase text-ink/80">
            <p>Digital marketing · Branding · Growth</p>
            <p className="hidden sm:block">Pondicherry</p>
          </div>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-ink">
                <span className="h-1.5 w-1.5 bg-crimson" />
                For founders, experts &amp; small teams
              </p>

              <SplitHeading
                lines={[
                  "Grow your brand",
                  { text: "online, the", accent: true },
                  "right way.",
                ]}
                className="mt-6 text-[clamp(2rem,5vw,4.6rem)]"
              />

              <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <p className="lede max-w-[36ch]">
                  Forgexmedia is a digital marketing and personal branding
                  studio for people with real expertise - and something worth
                  saying.
                </p>
                <div className="flex shrink-0 flex-col gap-3">
                  <Link href="/contact#book" className="btn btn-primary group">
                    {site.bookingLabel}
                    <span className="arrow-move" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="link-underline self-start text-[0.68rem] tracking-[0.16em] uppercase"
                  >
                    See the services
                    <span aria-hidden="true">↘</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 border border-ink/45"
              />
              <GrowthSystem className="w-full" />
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Digital marketing",
          "Personal branding",
          "Content",
          "Video",
          "Websites",
        ]}
      />

      {/* Stats */}
      <section className="border-b border-line">
        <div className="container-x grid grid-cols-2 gap-y-10 py-14 md:grid-cols-3 md:gap-y-0 md:py-16">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.06}
              className={
                i === 0
                  ? "md:pr-8"
                  : "border-l border-line pl-5 md:pl-8 md:pr-8"
              }
            >
              <p className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-ink">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-[0.72rem] tracking-[0.12em] uppercase">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[0.66rem] tracking-[0.02em] text-ink/80">
                {stat.note}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead
            index="01"
            label="Why Forgexmedia"
            title={
              <>
                Why brands
                <br />
                choose us<span className="text-crimson">.</span>
              </>
            }
            intro={
              <p>
                Most brands do not have a marketing problem. They have a
                position problem: the work is fine, but nobody can say what
                makes them different. We fix that first.
              </p>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {[
            {
              k: "01",
              t: "A position you can defend",
              b: "We find the sharpest true thing about you and build the story around it. Not a slogan - a point of view your customer can repeat after one meeting.",
              tags: null,
            },
            {
              k: "02",
              t: "Content that keeps up",
              b: "One plan covers everything that goes out, so your pages look active and consistent instead of looking like a side project.",
              tags: ["Content", "Shoots", "Edited video", "Posting"],
            },
            {
              k: "03",
              t: "A report you can act on",
              b: "Every month you get the numbers that matter and a short list of what changes next. No 40-slide deck.",
              tags: null,
            },
          ].map((item, i) => (
            <Reveal
              key={item.k}
              delay={i * 0.05}
              className="border-t border-line pt-6"
            >
              <span className="text-[0.62rem] tracking-[0.18em] text-ink">
                {item.k}
              </span>
              <h3 className="display mt-4 text-[1.45rem] leading-tight md:text-[1.6rem]">
                {item.t}
              </h3>
              <p className="mt-3 max-w-xl text-[0.86rem] leading-[1.75] text-ink/80">
                {item.b}
              </p>
              {item.tags ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-line-soft px-2.5 py-1 text-[0.58rem] tracking-[0.14em] uppercase text-ink/80"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
          <Link
            href="/about"
            className="link-underline text-[0.68rem] tracking-[0.16em] uppercase"
          >
            How we work
            <span aria-hidden="true">↗</span>
          </Link>
          <p className="text-[0.66rem] tracking-[0.02em] text-ink/80">
            One team, from first idea to published work.
          </p>
        </Reveal>
      </section>

      {/* Differentiators */}
      <section className="border-y border-line bg-paper">
        <div className="container-x py-20 md:py-24">
          <Reveal>
            <SectionHead
              index="02"
              title="What makes us different"
              intro="We do not start with posts. We start with your business - then build the marketing around what is true."
            />
          </Reveal>

          <div className="mt-12 border-t border-line">
            {differentiators.map((item, i) => (
              <Reveal key={item.n} delay={i * 0.04}>
                <div className="group grid gap-3 border-b border-line py-6 transition-colors duration-500 hover:bg-paper/60 md:grid-cols-12 md:items-baseline md:gap-8 md:py-7">
                  <span className="text-[0.6rem] tracking-[0.18em] text-ink md:col-span-1">
                    {item.n}
                  </span>
                  <h3 className="display text-[1.3rem] leading-tight md:col-span-5 md:text-[1.55rem]">
                    {item.title}
                  </h3>
                  <p className="text-[0.86rem] leading-[1.75] text-ink/80 md:col-span-5">
                    {item.body}
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden justify-self-end text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:col-span-1 md:block"
                  >
                    <LogoMark className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead
            index="03"
            label="Services"
            title={
              <>
                Everything you need
                <br />
                to grow online<span className="text-crimson">.</span>
              </>
            }
            intro="Start with the part you need most. Every service begins the same way: we understand the business before we make anything."
            action={
              <Link
                href="/services"
                className="link-underline hidden text-[0.62rem] tracking-[0.16em] uppercase sm:inline-flex"
              >
                All services <span aria-hidden="true">↗</span>
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12">
          <ServiceIndex services={services} />
        </div>
      </section>

      <CtaBand />
      <Footer />
    </>
  );
}
