import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { site } from "@/lib/site";

const montserrat = localFont({
  src: "../fonts/Montserrat-Bold.otf",
  variable: "--font-montserrat",
  weight: "700",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const dmSans = localFont({
  src: "../fonts/DMSans-Bold.ttf",
  variable: "--font-dm-sans",
  weight: "700",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://forgexmedia.vercel.app"),
  title: {
    default: "Forgexmedia - Digital marketing & personal branding",
    template: "%s - Forgexmedia",
  },
  description: site.description,
  keywords: [
    "digital marketing",
    "personal branding",
    "content strategy",
    "video editing",
    "social media management",
    "website design",
    "Pondicherry",
  ],
  openGraph: {
    title: "Forgexmedia - Digital marketing & personal branding",
    description: site.description,
    type: "website",
    locale: "en_IN",
    siteName: site.legal,
  },
  twitter: {
    card: "summary_large_image",
    title: "Forgexmedia - Digital marketing & personal branding",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#E8DCC8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper text-ink">
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-[0.7rem] focus:tracking-[0.16em] focus:text-paper focus:uppercase"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <StickyWhatsApp />
      </body>
    </html>
  );
}
