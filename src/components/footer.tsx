import Link from "next/link";
import { Logo } from "@/components/logo";
import { site, whatsappHref } from "@/lib/site";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const contactLinks = [
  { label: site.email, href: `mailto:${site.email}` },
  { label: site.phoneDisplay, href: `tel:+${site.whatsappNumber}` },
  { label: "WhatsApp", href: whatsappHref, blank: true },
  ...site.socials.map((social) => ({
    label: social.label,
    href: social.href,
    blank: social.href.startsWith("http"),
  })),
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper text-ink">
      <div className="container-x py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo href="/" className="mb-4" />
            <p className="text-[0.75rem] tracking-[0.14em] text-ink/60 leading-snug max-w-xs">
              Digital marketing and personal branding studio in Pondicherry.
            </p>
          </div>

          <div>
            <p className="text-[0.62rem] tracking-[0.18em] uppercase text-ink mb-4">
              Navigate
            </p>
            <ul className="space-y-3 text-[0.8rem]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.62rem] tracking-[0.18em] uppercase text-ink mb-4">
              Contact
            </p>
            <ul className="space-y-3 text-[0.8rem]">
              {contactLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.blank ? "_blank" : undefined}
                    rel={item.blank ? "noopener noreferrer" : undefined}
                    className="hover:text-ink transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.62rem] tracking-[0.18em] uppercase text-ink mb-4">
              Studio
            </p>
            <p className="text-[0.8rem]">{site.location}</p>
          </div>
        </div>

        <div
          className="mt-10 border-t border-line pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <p className="text-[0.68rem] tracking-[0.12em] text-ink/50">
            © {site.copyrightYear} Forgexmedia Digital Marketing.
          </p>
          <p className="text-[0.68rem] tracking-[0.12em] text-ink/50">
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
