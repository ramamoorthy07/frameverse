import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { footerNav, legalNav, site } from "@/data/site";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-luxe grid gap-14 py-20 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5">
          <Logo />
          <p className="max-w-sm font-display text-2xl italic leading-snug text-ivory/80">{site.tagline}</p>
          <div className="flex gap-2">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vizha Studio on Instagram"
              className="inline-flex size-11 items-center justify-center border border-line text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={whatsappLink(defaultEnquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              className="inline-flex size-11 items-center justify-center border border-line text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <WhatsAppIcon size={18} />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="mb-5 font-sans text-eyebrow uppercase text-gold">Explore</h2>
          <ul className="grid gap-1">
            {footerNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-10 items-center text-sm text-mist transition-colors hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic md:col-span-4">
          <h2 className="mb-5 font-sans text-eyebrow uppercase text-gold">Contact</h2>
          <ul className="grid gap-3 text-sm text-mist">
            <li>
              <a href={site.contact.phoneHref} className="inline-flex min-h-10 items-center gap-3 hover:text-ivory">
                <Phone aria-hidden="true" className="size-4 text-gold" strokeWidth={1.5} />
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="inline-flex min-h-10 items-center gap-3 break-all hover:text-ivory">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-gold" strokeWidth={1.5} />
                {site.contact.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(defaultEnquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-3 hover:text-ivory"
              >
                <WhatsAppIcon size={16} className="text-gold" />
                WhatsApp enquiry
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-line">
        <div className="container-luxe flex flex-col gap-4 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved. Some category imagery is licensed from Unsplash and credited.
          </p>
          <ul className="flex gap-6">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-10 items-center hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
