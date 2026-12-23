import { PlaceholderBadge } from "@/components/ui/Feedback";

/** Shown next to every AI-powered result until a real model is connected. */
export function MockNotice({ note }: { note?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-mist">
      <PlaceholderBadge>Mock AI · Demo data</PlaceholderBadge>
      {note && <span>{note}</span>}
    </div>
  );
}

export function ToolCard({ id, title, description, children }: { id: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id={`${id}-title`} className="font-display text-display-sm text-ivory">
            {title}
          </h2>
          <p className="mt-4 text-mist">{description}</p>
          <div className="mt-6">
            <MockNotice />
          </div>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
