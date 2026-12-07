import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingCall } from "@/components/booking-call";
import { ContactForm } from "@/components/contact-form";
import { FaqList } from "@/components/faq-list";
import { Marquee } from "@/components/marquee";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import Footer from "@/components/footer";
import { booking, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute strategy call with Forgexmedia, or send a short brief. We reply within one working day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="05 / Contact"
        label="Book a free strategy call"
        lines={["Tell us what", { text: "you're building.", accent: true }]}
        intro="A free 30-minute call, a look at what you have, and an honest read on whether we can help. Pick a slot below or send a short brief."
        meta={[
          { label: "Email", value: site.email },
          { label: "WhatsApp", value: site.phoneDisplay },
          { label: "Call hours", value: booking.hours },
          { label: "Reply time", value: "Within one working day" },
        ]}
      />

      {/* Booking */}
      <section id="book" className="scroll-mt-24 border-b border-line">
        <div className="container-x py-16 md:py-20">
          <Reveal>
            <p className="eyebrow text-ink">Book your strategy call</p>
            <h2 className="display mt-5 max-w-[24ch] text-[clamp(1.9rem,3.4vw,2.8rem)]">
              Choose a time that works.
            </h2>
            <p className="lede mt-4 max-w-xl">
              Calls run every day between 7:00 and 10:00 pm IST, in 30-minute
              slots. Choose Google Meet or a phone call - whichever is easier.
            </p>
          </Reveal>
          <Reveal className="mt-10" delay={0.05}>
            <BookingCall />
          </Reveal>
        </div>
      </section>

      <section id="form" className="scroll-mt-24 border-b border-line">
        <div className="container-x grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-ink">Or send a brief</p>
              <h2 className="display mt-5 text-[clamp(1.9rem,3.4vw,2.8rem)]">
                Start with the short version.
              </h2>
              <p className="lede mt-4 max-w-xl">
                Nothing here is a commitment. We use it to prepare for the call
                so you do not have to repeat yourself.
              </p>
            </Reveal>
            <Reveal className="mt-10" delay={0.05}>
              <Suspense
                fallback={<div className="min-h-[26rem]" aria-hidden="true" />}
              >
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal>
              <div className="border border-line bg-card p-6">
                <p className="eyebrow text-ink/60">Prefer to talk?</p>
                <h3 className="display mt-4 text-[1.4rem]">
                  Book a strategy call
                </h3>
                <p className="mt-3 text-[0.82rem] leading-[1.75] text-ink/66">
                  Thirty minutes, video or phone. Bring the messy version of
                  the problem.
                </p>
                <a
                  href="#book"
                  className="btn btn-primary mt-6 w-full justify-between"
                >
                  Choose a time <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost mt-3 w-full justify-between"
                >
                  WhatsApp us <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>

            <Reveal className="mt-8" delay={0.06}>
              <div className="border-t border-line pt-5">
                <p className="eyebrow text-ink/58">Direct</p>
                <ul className="mt-4 space-y-3 text-[0.85rem]">
                  <li className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <span className="text-ink/60">Email</span>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-right transition-colors hover:text-ink"
                    >
                      {site.email}
                    </a>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <span className="text-ink/60">WhatsApp</span>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-right transition-colors hover:text-ink"
                    >
                      {site.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-baseline justify-between gap-4">
                    <span className="text-ink/60">Studio</span>
                    <span className="text-right">{site.location}</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="container-x py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-ink">FAQ</p>
            <h2 className="display mt-5 text-[clamp(2rem,3.6vw,3rem)]">
              The things people ask first.
            </h2>
            <p className="lede mt-4">
              Anything else, ask on WhatsApp - a person answers, not a bot.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.06}>
            <FaqList />
          </Reveal>
        </div>
      </section>

      <Marquee
        items={[
          "Digital marketing",
          "Personal branding",
          "Content",
          "Video",
          "Forgexmedia",
        ]}
        tone="ink"
      />
      <Footer />
    </>
  );
}
