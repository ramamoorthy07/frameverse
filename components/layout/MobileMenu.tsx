"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { useScrollLock } from "@/components/animations/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { mainNav, site } from "@/data/site";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/tokens";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const trapRef = useFocusTrap<HTMLDivElement>(open, onClose);
  useScrollLock(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={trapRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col bg-ink lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: ease.cinema }}
        >
          <div className="container-luxe flex items-center justify-between py-4">
            <Logo onClick={onClose} />
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-11 items-center justify-center text-ivory"
              aria-label="Close menu"
            >
              <X aria-hidden="true" className="size-6" strokeWidth={1.25} />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-luxe flex flex-1 flex-col justify-center">
            <ul className="flex flex-col gap-1">
              {mainNav.map((link, i) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: ease.luxe }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 items-baseline gap-4 font-display text-5xl leading-tight sm:text-6xl",
                        active ? "text-gold italic" : "text-ivory",
                      )}
                    >
                      <span className="font-sans text-xs tracking-[0.2em] text-mist">0{i + 1}</span>
                      {link.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <motion.div
            className="container-luxe flex flex-col gap-6 border-t border-line py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Button href="/book" onClick={onClose} size="lg" className="w-full">
              Book a Session
            </Button>
            <div className="flex items-center justify-between text-sm text-mist">
              <a href={site.contact.phoneHref} className="min-h-11 content-center hover:text-gold">
                {site.contact.phoneDisplay}
              </a>
              <div className="flex gap-2">
                <a
                  href={whatsappLink(defaultEnquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enquire on WhatsApp"
                  className="inline-flex size-11 items-center justify-center hover:text-gold"
                >
                  <WhatsAppIcon />
                </a>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex size-11 items-center justify-center hover:text-gold"
                >
                  <InstagramIcon />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
