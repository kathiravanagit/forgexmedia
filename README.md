# Forgexmedia — digital marketing & personal branding

A four-page marketing site built with Next.js 16 (App Router), Tailwind CSS 4,
shadcn/ui primitives, GSAP + ScrollTrigger and Lenis.

No photography is used. Every visual is an animated SVG/CSS diagram, so the site
has no external image requests.

## Run it

```bash
npm run dev     # http://localhost:3000
npm run build
npm start
```

## Where things live

| What | File |
| --- | --- |
| Brand copy, services, packages, FAQs | `src/lib/site.ts` |
| Colours, fonts, buttons, paper texture | `src/app/globals.css` |
| Fonts (the only two used) | `src/fonts/` |
| Nav + mobile menu | `src/components/site-nav.tsx` |
| Footer | `src/components/site-footer.tsx` |
| Sticky WhatsApp button | `src/components/sticky-whatsapp.tsx` |
| Booking calendar | `src/components/booking-call.tsx` |
| Animated growth diagram | `src/components/growth-system.tsx` |
| Animated funnel diagram | `src/components/funnel-leak.tsx` |
| Page motion (Lenis + reveal) | `src/components/smooth-scroll.tsx`, `reveal.tsx`, `split-heading.tsx` |
| Pages | `src/app/{page,services,about,contact}` |

## Things to replace before launch

1. **Google Forms** — `googleForms` in `src/lib/site.ts` holds both form ids and
   their card copy. The contact page links to each form; they are not embedded,
   so the form opens in Google Forms in a new tab and its own colours (set with
   the palette icon) apply. The second id (`…1FAIpQLSe20…`) is retired: Google
   answers "file does not exist". Replace the id, or drop the entry, when a live
   form takes its place. The built-in enquiry form has been removed; only the
   booking panel still posts to our own API.
2. **Booking delivery** — the booking panel POSTs to `/api/enquiry`, which
   validates, applies a honeypot and a per-IP burst limit, then hands the mail
   to `src/lib/mailer.ts`. That tries **Resend** first (`RESEND_API_KEY`, and
   optionally `MAIL_FROM`) and **FormSubmit** second, which needs no account.

   Resend in sandbox mode sends from `onboarding@resend.dev` and only to the
   address the Resend account was opened with, so open it with — and address the
   booking to — `forgexmedia123@gmail.com`; set `MAIL_FROM` once a domain is
   verified. FormSubmit scopes activation per address and origin: a new
   recipient or domain needs one "Activate Form" click in that inbox first.

   If both relays are down the submission is written to the function log and the
   panel offers the same details as a WhatsApp message or a prefilled email, so
   the lead is never lost.
3. **Booking calendar** — confirms in the UI, offers an `.ics` download and a
   WhatsApp confirmation, and emails the request. Connect it to a real
   calendar/booking backend before launch.
4. **Socials** — `site.email` and `site.socials` (Instagram) are live; both
   footers link them. Add more entries to `site.socials` for other profiles.
5. **Domain** — `metadataBase` in `src/app/layout.tsx` points at
   `forgexmedia.vercel.app`. Update it when a custom domain goes live.

## Palette & type

- Paper `#E8DCC8`, deep red `#C8102E`, ink `#111111`
- Display: Montserrat Bold (`.display`)
- Body: DM Sans Bold
- WhatsApp button: brand green `#25D366`

Both fonts are self-hosted through `next/font/local`; no Google Fonts request
is made at runtime.
