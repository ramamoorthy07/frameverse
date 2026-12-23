import { categoryLabel } from "@/data/categories";
import { findPackage } from "@/data/services";
import type { BookingDraft } from "@/components/booking/types";

interface ReviewStepProps {
  draft: BookingDraft;
  onEdit: (step: number) => void;
}

export function ReviewStep({ draft, onEdit }: ReviewStepProps) {
  const pkg = findPackage(draft.packageId);
  const date = draft.date
    ? new Date(`${draft.date}T00:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "—";

  const rows: { label: string; value: string; step: number }[] = [
    { label: "Service", value: draft.service ? categoryLabel(draft.service) : "—", step: 0 },
    { label: "Preferred date", value: `${date}${draft.flexibleDates ? " (flexible)" : ""}`, step: 1 },
    { label: "Package", value: pkg?.name ?? "—", step: 2 },
    { label: "Name", value: draft.name, step: 3 },
    { label: "Email", value: draft.email, step: 3 },
    { label: "Phone", value: draft.phone, step: 3 },
    { label: "Location", value: draft.location || "Not specified", step: 3 },
    { label: "Message", value: draft.message || "No message", step: 3 },
  ];

  return (
    <div>
      <h2 className="font-display text-display-sm text-ivory">Review your request</h2>
      <p className="mt-3 max-w-2xl text-mist">
        Please check everything below. Submitting sends a booking <em>request</em>. Your date is not reserved until the studio
        confirms availability with you.
      </p>
      <dl className="mt-10 divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
            <dt className="text-eyebrow uppercase text-mist sm:col-span-3">{row.label}</dt>
            <dd className="whitespace-pre-line break-words text-ivory sm:col-span-7">{row.value}</dd>
            <dd className="sm:col-span-2 sm:text-right">
              <button
                type="button"
                onClick={() => onEdit(row.step)}
                className="min-h-11 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-soft"
                aria-label={`Edit ${row.label.toLowerCase()}`}
              >
                Edit
              </button>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
