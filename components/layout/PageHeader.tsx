import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { StaggerText } from "@/components/animations/StaggerText";
import { Eyebrow } from "@/components/ui/SectionHeading";

interface PageHeaderProps {
  eyebrow: string;
  title: string[];
  description?: ReactNode;
  children?: ReactNode;
}

/** Editorial page opener used by every inner page. Each title entry is a line. */
export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="container-luxe pb-16 pt-36 sm:pt-44 md:pb-24">
      <Reveal y={12}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <h1 className="mt-8 max-w-6xl text-display text-ivory md:text-display-xl">
        <StaggerText immediate delay={0.1} lines={title} lineClassName="block last:italic last:text-gold-soft" />
      </h1>
      {description && (
        <Reveal delay={0.4} y={16}>
          <div className="mt-8 max-w-2xl text-lead text-mist">{description}</div>
        </Reveal>
      )}
      {children && (
        <Reveal delay={0.55} y={16} className="mt-10">
          {children}
        </Reveal>
      )}
    </header>
  );
}
