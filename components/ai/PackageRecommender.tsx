"use client";

import { useState } from "react";
import { MockNotice } from "@/components/ai/MockNotice";
import { Button } from "@/components/ui/Button";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { SelectField } from "@/components/ui/Field";
import { categories } from "@/data/categories";
import { cn } from "@/lib/cn";
import { aiRecommend } from "@/services/ai";
import type { CategorySlug } from "@/types";
import type { RecommendInput, RecommendResponse } from "@/types/ai";

const scales: { id: RecommendInput["scale"]; label: string }[] = [
  { id: "intimate", label: "Intimate" },
  { id: "medium", label: "Medium" },
  { id: "grand", label: "Grand" },
];

const priorityOptions: { id: RecommendInput["priorities"][number]; label: string }[] = [
  { id: "candid", label: "Candid moments" },
  { id: "portraits", label: "Portrait time" },
  { id: "album", label: "Designed album" },
  { id: "multi-event", label: "Multiple events" },
  { id: "speed", label: "Quick turnaround" },
];

export function PackageRecommender() {
  const [occasion, setOccasion] = useState<CategorySlug>("wedding");
  const [scale, setScale] = useState<RecommendInput["scale"]>("medium");
  const [priorities, setPriorities] = useState<RecommendInput["priorities"]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<(RecommendResponse & { occasion: CategorySlug }) | null>(null);

  const toggle = (id: RecommendInput["priorities"][number]) =>
    setPriorities((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError(null);
    const response = await aiRecommend({ occasion, scale, priorities });
    setPending(false);
    if (response.ok) setResult({ ...response.data, occasion });
    else setError(response.error);
  };

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <form onSubmit={submit} className="flex flex-col gap-8">
        <SelectField id="rec-occasion" label="Occasion" value={occasion} onChange={(e) => setOccasion(e.target.value as CategorySlug)}>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.label}
            </option>
          ))}
        </SelectField>

        <fieldset>
          <legend className="text-eyebrow uppercase text-mist">Scale</legend>
          <div className="mt-3 flex gap-2">
            {scales.map((s) => (
              <label key={s.id} className={cn("flex min-h-11 flex-1 cursor-pointer items-center justify-center border text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold", scale === s.id ? "border-gold text-ivory" : "border-line text-mist hover:text-ivory")}>
                <input type="radio" name="scale" value={s.id} checked={scale === s.id} onChange={() => setScale(s.id)} className="sr-only" />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-eyebrow uppercase text-mist">What matters most?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {priorityOptions.map((p) => {
              const active = priorities.includes(p.id);
              return (
                <label key={p.id} className={cn("flex min-h-11 cursor-pointer items-center border px-4 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold", active ? "border-gold text-ivory" : "border-line text-mist hover:text-ivory")}>
                  <input type="checkbox" checked={active} onChange={() => toggle(p.id)} className="sr-only" />
                  {p.label}
                </label>
              );
            })}
          </div>
        </fieldset>

        <Button type="submit" disabled={pending} aria-busy={pending}>
          {pending ? <Spinner label="Finding a package" /> : null} Recommend a package
        </Button>
      </form>

      <div aria-live="polite">
        {error && <Alert tone="error">{error}</Alert>}
        {result && (
          <div className="border border-gold/40 bg-gold/5 p-8">
            <MockNotice />
            <p className="mt-6 text-eyebrow uppercase text-gold">Suggested starting point</p>
            <p className="mt-2 font-display text-4xl text-ivory">{result.packageName}</p>
            <p className="text-mist">{result.serviceTitle}</p>
            <ul className="mt-6 space-y-2 text-sm text-ivory">
              {result.reasons.map((r) => (
                <li key={r} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-gold" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/book?service=${result.occasion}&package=${result.packageId}`}>Enquire about this</Button>
              <Button href="/services" variant="outline">
                Compare packages
              </Button>
            </div>
          </div>
        )}
        {!result && !error && <p className="text-mist">Choose your occasion and priorities to get a suggestion.</p>}
      </div>
    </div>
  );
}
