import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import Footer from "@/components/footer";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Digital marketing and personal branding services from Forgexmedia - branding, content, video, shoots, social media, analytics, marketing plans and websites.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="02 / Services"
        label="Digital marketing & personal branding"
        lines={[
          "Everything you need",
          { text: "to grow your brand", accent: true },
          "online.",
        ]}
        intro="You do not need ten different agencies. You need one team that understands your business, plans the work and does it - from the first idea to the last post."
        meta={[
          { label: "Focus", value: "Digital marketing · Personal branding" },
          { label: "Based", value: "Pondicherry" },
          { label: "Strategy calls", value: "Every day, 7–10 pm IST" },
        ]}
      />

      {/* Index */}
      <section className="border-b border-line">
        <div className="container-x grid gap-x-12 gap-y-0 py-14 md:grid-flow-col md:grid-cols-2 md:grid-rows-4 md:py-16">
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="group flex items-center justify-between gap-6 border-b border-line py-3.5"
            >
              <span className="flex items-baseline gap-4">
                <span className="text-[0.58rem] tracking-[0.18em] text-ink">
                  {service.n}
                </span>
                <span className="display text-[1.02rem] transition-transform duration-300 group-hover:translate-x-1">
                  {service.title}
                </span>
              </span>
              <span className="text-[0.55rem] tracking-[0.14em] text-ink/55 transition-colors group-hover:text-ink">
                ↓
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Services detail */}
      <div className="container-x">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            className="scroll-mt-24 border-b border-line py-14 md:py-20"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-1">
                <span className="display text-[1.1rem] text-ink">
                  {service.n}
                </span>
              </div>

              <div className="lg:col-span-5">
                <h2 className="display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02]">
                  {service.title}
                </h2>
                <p className="mt-3 text-[0.72rem] tracking-[0.14em] uppercase text-ink">
                  {service.tagline}
                </p>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}#form`}
                  className="link-underline mt-7 inline-flex text-[0.66rem] tracking-[0.16em] uppercase"
                >
                  Discuss this service <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <div className="lg:col-span-6">
                <p className="text-[0.98rem] leading-[1.8] text-ink/78">
                  {service.description}
                </p>

                <div className="mt-7 border-t border-line pt-6">
                  <p className="eyebrow text-ink/58">What you get</p>
                  <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[0.82rem] leading-snug"
                      >
                        <span className="mt-0.5 text-ink">+</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <CtaBand
        kicker="Not sure what you need?"
        title="Tell us the problem. We'll point you to the right service."
        body="Book a free 30-minute call and we will look at where you are now and what would help most. No deck, no pressure."
        word="Choose a service"
        bookLabel="Book a free call"
      />
      <Footer />
    </>
  );
}
