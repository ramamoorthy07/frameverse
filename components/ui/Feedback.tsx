import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "info" | "error" | "success" | "notice";

const tones: Record<Tone, { className: string; Icon: typeof Info }> = {
  info: { className: "border-line bg-ink-2 text-ivory", Icon: Info },
  notice: { className: "border-gold/40 bg-gold/5 text-ivory", Icon: Info },
  error: { className: "border-danger/50 bg-danger/10 text-ivory", Icon: AlertCircle },
  success: { className: "border-success/50 bg-success/10 text-ivory", Icon: CheckCircle2 },
};

export function Alert({ tone = "info", title, children, className }: { tone?: Tone; title?: string; children?: ReactNode; className?: string }) {
  const { className: toneClass, Icon } = tones[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("flex gap-3 border p-4 text-sm leading-relaxed", toneClass, className)}>
      <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", tone === "error" ? "text-danger" : tone === "success" ? "text-success" : "text-gold")} />
      <div className="space-y-1">
        {title && <p className="font-medium">{title}</p>}
        {children && <div className="text-mist">{children}</div>}
      </div>
    </div>
  );
}

export function Spinner({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <span role="status" className={cn("inline-flex items-center gap-2", className)}>
      <Loader2 aria-hidden="true" className="size-4 animate-spin" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Marks sample or mock content so it is never mistaken for real data. */
export function PlaceholderBadge({ children = "Placeholder", className }: { children?: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 border border-gold/40 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-gold", className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
      {children}
    </span>
  );
}
