"use client";

import { useState } from "react";
import { MockNotice } from "@/components/ai/MockNotice";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { FrameImage } from "@/components/ui/FrameImage";
import { categoryLabel } from "@/data/categories";
import { studioPhotos } from "@/data/photos";
import { cn } from "@/lib/cn";
import { aiCategorize } from "@/services/ai";
import type { CategorizeResponse } from "@/types/ai";

const samples = [studioPhotos.ceremonyLaughter, studioPhotos.groomRoyal, studioPhotos.coupleSilhouette, studioPhotos.brideLavender];

export function AutoCategorize() {
  const [selected, setSelected] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CategorizeResponse | null>(null);

  const analyse = async (photoId: string) => {
    setSelected(photoId);
    setPending(true);
    setError(null);
    setResult(null);
    const response = await aiCategorize(photoId);
    setPending(false);
    if (response.ok) setResult(response.data);
    else setError(response.error);
  };

  return (
    <div>
      <p className="mb-4 text-sm text-mist">Pick a photograph to analyse:</p>
      <ul className="grid grid-cols-4 gap-3">
        {samples.map((photo) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => analyse(photo.id)}
              aria-pressed={selected === photo.id}
              aria-label={`Analyse: ${photo.caption}`}
              className={cn("group block w-full outline-offset-2", selected === photo.id && "outline outline-1 outline-gold")}
            >
              <FrameImage photo={photo} fill hoverZoom sizes="20vw" className="aspect-square" />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8" aria-live="polite">
        {pending && (
          <p className="flex items-center gap-2 text-mist">
            <Spinner label="Analysing" /> Analysing…
          </p>
        )}
        {error && <Alert tone="error">{error}</Alert>}
        {result && (
          <div className="space-y-6">
            <MockNotice note={result.note} />
            <ul className="space-y-3">
              {result.predictions.map((p) => (
                <li key={p.category}>
                  <div className="flex justify-between text-sm">
                    <span className="text-ivory">{categoryLabel(p.category)}</span>
                    <span className="text-mist">{Math.round(p.confidence * 100)}%</span>
                  </div>
                  <div className="mt-1 h-px bg-line">
                    <div className="h-px bg-gold" style={{ width: `${p.confidence * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {result.tags.map((t) => (
                <span key={t} className="border border-line px-3 py-1 text-xs text-mist">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
