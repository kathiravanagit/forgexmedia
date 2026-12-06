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

1. **Google Form** — `site.googleFormUrl` in `src/lib/site.ts` points at the live
   form and is linked below the contact form and in the success state.
2. **Contact + booking delivery** — both forms POST to `/api/enquiry`, which
   validates, applies a honeypot and a per-IP burst limit, then forwards to
   FormSubmit for delivery to `sandysanthosh41061@gmail.com`. FormSubmit scopes
   activation per origin, so serving the site from a new domain needs one
   "Activate Form" click for that origin.
3. **Booking calendar** — confirms in the UI, offers an `.ics` download and a
   WhatsApp confirmation, and emails the request. Connect it to a real
   calendar/booking backend before launch.
4. **Socials** — `site.email` is live; `site.socials` are `#` placeholders.
   Replace them with the real profile URLs.
5. **Domain** — `metadataBase` in `src/app/layout.tsx` points at
   `forgexmedia.vercel.app`. Update it when a custom domain goes live.

## Palette & type

- Paper `#E8DCC8`, deep red `#C8102E`, ink `#111111`
- Display: Montserrat Bold (`.display`)
- Body: DM Sans Bold
- WhatsApp button: brand green `#25D366`

Both fonts are self-hosted through `next/font/local`; no Google Fonts request
is made at runtime.
