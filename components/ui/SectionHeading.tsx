import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-4 text-eyebrow uppercase text-gold", className)}>
      <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-col gap-6", align === "center" && "items-center text-center", className)}>
      {eyebrow && <Eyebrow className={align === "center" ? "justify-center" : undefined}>{eyebrow}</Eyebrow>}
      <Heading className="max-w-4xl text-display-sm text-ivory sm:text-display">{title}</Heading>
      {description && <p className="max-w-2xl text-lead text-mist">{description}</p>}
    </header>
  );
}
