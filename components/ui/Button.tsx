"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useMagnetic } from "@/hooks/useMagnetic";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex min-h-11 items-center justify-center gap-3 overflow-hidden text-[0.78rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 ease-[var(--ease-luxe)] disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-ink hover:bg-gold-soft",
  outline: "border border-ivory/30 text-ivory hover:border-gold hover:text-gold",
  ghost: "text-ivory hover:text-gold",
  light: "bg-ivory text-ink hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4 sm:px-10 sm:py-5",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & { href: string; external?: boolean } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", size = "md", magnetic = false, className, children } = props;
  const magneticRef = useMagnetic<HTMLSpanElement>(magnetic ? 0.25 : 0);
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <span ref={magnetic ? magneticRef : undefined} className="relative z-10 inline-flex items-center gap-3">
      {children}
    </span>
  );

  if (props.href !== undefined) {
    const { href, external, variant: _v, size: _s, magnetic: _m, className: _c, children: _ch, ...rest } = props;
    if (external || /^(https?:|mailto:|tel:)/.test(href)) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...rest}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const { variant: _v, size: _s, magnetic: _m, className: _c, children: _ch, href: _h, type = "button", ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
