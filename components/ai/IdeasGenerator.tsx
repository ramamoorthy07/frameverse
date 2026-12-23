"use client";

import { useState } from "react";
import { MockNotice } from "@/components/ai/MockNotice";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { categories } from "@/data/categories";
import { cn } from "@/lib/cn";
import { aiIdeas } from "@/services/ai";
import type { CategorySlug } from "@/types";
import type { IdeasResponse } from "@/types/ai";

export function IdeasGenerator() {
  const [category, setCategory] = useState<CategorySlug | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ideas, setIdeas] = useState<IdeasResponse | null>(null);

  const load = async (slug: CategorySlug) => {
    setCategory(slug);
    setPending(true);
    setError(null);
    const response = await aiIdeas(slug);
    setPending(false);
    if (response.ok) setIdeas(response.data);
    else setError(response.error);
  };

  return (
    <div>
      <div role="group" aria-label="Choose an occasion for ideas" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => load(c.slug)}
            aria-pressed={category === c.slug}
            className={cn(
              "min-h-11 border px-4 text-[0.75rem] uppercase tracking-[0.18em] transition-colors",
              category === c.slug ? "border-gold text-ivory" : "border-line text-mist hover:text-ivory",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="mt-10" aria-live="polite">
        {!category && <p className="text-mist">Choose an occasion above to see theme and pose ideas.</p>}
        {pending && (
          <p className="flex items-center gap-2 text-mist">
            <Spinner label="Generating ideas" /> Gathering ideas…
          </p>
        )}
        {error && <Alert tone="error">{error}</Alert>}
        {ideas && !pending && (
          <div className="space-y-10">
            <MockNotice note="Ideas come from a curated list, not a live model." />
            <div className="grid gap-6 sm:grid-cols-2">
              {ideas.themes.map((t) => (
                <article key={t.title} className="border border-line p-6">
                  <h3 className="text-2xl text-ivory">{t.title}</h3>
                  <p className="mt-2 text-sm text-mist">{t.description}</p>
                </article>
              ))}
            </div>
            <div>
              <h3 className="text-eyebrow uppercase text-gold">Pose prompts</h3>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {ideas.poses.map((pose, i) => (
                  <li key={pose} className="flex gap-4 text-ivory">
                    <span className="font-display text-gold">{String(i + 1).padStart(2, "0")}</span>
                    {pose}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
