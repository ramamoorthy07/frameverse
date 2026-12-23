"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { mainNav } from "@/data/site";
import { cn } from "@/lib/cn";

export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color] duration-700 ease-[var(--ease-luxe)]",
          scrolled
            ? "border-b border-line bg-ink/90 py-2 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent py-4",
        )}
      >
        <nav aria-label="Main" className="container-luxe flex items-center justify-between gap-6">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {mainNav.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-3 text-[0.75rem] uppercase tracking-[0.2em] transition-colors duration-300",
                      active ? "text-gold" : "text-ivory/80 hover:text-ivory",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 bottom-2 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-luxe)]",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Button href="/book" variant="outline" className="hidden sm:inline-flex" magnetic>
              Book a Session
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex size-11 items-center justify-center text-ivory lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu aria-hidden="true" className="size-6" strokeWidth={1.25} />
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}
