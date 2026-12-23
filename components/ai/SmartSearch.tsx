"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { MockNotice } from "@/components/ai/MockNotice";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { FrameImage } from "@/components/ui/FrameImage";
import { categoryLabel } from "@/data/categories";
import { findPhoto } from "@/data/photos";
import { aiSearch } from "@/services/ai";
import type { Photo } from "@/types";
import type { SearchResponse } from "@/types/ai";

const examples = ["Show me cinematic bride portraits", "Black and white wedding moments", "Romantic couple at night", "Traditional ceremony with garlands"];

type State = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string } | { kind: "done"; data: SearchResponse; photos: Photo[] };

export function SmartSearch() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const run = async (text: string) => {
    const q = text.trim();
    if (q.length < 2) {
      setState({ kind: "error", message: "Type a little more to search." });
      return;
    }
    setQuery(q);
    setState({ kind: "loading" });
    const result = await aiSearch(q);
    if (!result.ok) {
      setState({ kind: "error", message: result.error });
      return;
    }
    const photos = result.data.results.map((r) => findPhoto(r.photoId)).filter((p): p is Photo => !!p);
    setState({ kind: "done", data: result.data, photos });
  };

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          run(query);
        }}
        className="flex items-center gap-3 border-b border-ivory/25 focus-within:border-gold"
      >
        <label htmlFor="smart-search" className="sr-only">
          Describe the photographs you want to see
        </label>
        <Search aria-hidden="true" className="size-5 shrink-0 text-gold" strokeWidth={1.25} />
        <input
          id="smart-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Show me sunset bride portraits…"
          className="min-h-14 w-full bg-transparent font-display text-2xl text-ivory placeholder:text-mist/50 focus:outline-none"
          maxLength={300}
        />
        <button type="submit" className="min-h-11 shrink-0 px-3 text-[0.75rem] uppercase tracking-[0.2em] text-ivory hover:text-gold" disabled={state.kind === "loading"}>
          Search
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => run(example)}
            className="min-h-9 border border-line px-3 text-xs text-mist transition-colors hover:border-gold hover:text-ivory"
          >
            {example}
          </button>
        ))}
      </div>

      <div className="mt-10" aria-live="polite">
        {state.kind === "loading" && (
          <p className="flex items-center gap-2 text-mist">
            <Spinner label="Searching" /> Searching…
          </p>
        )}
        {state.kind === "error" && <Alert tone="error">{state.message}</Alert>}
        {state.kind === "done" && (
          <div className="space-y-6">
            <MockNotice note={state.data.note} />
            <p className="text-sm text-mist">
              Understood as:{" "}
              {[...state.data.interpreted.categories.map(categoryLabel), ...state.data.interpreted.keywords].join(", ") || "nothing specific"}
              {state.data.interpreted.unmatched.length > 0 && <> · No match for “{state.data.interpreted.unmatched.join(", ")}”</>}
            </p>
            {state.photos.length === 0 ? (
              <p className="text-ivory">No photographs matched. Try a category such as “wedding” or a mood like “cinematic”.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {state.photos.map((photo, i) => (
                  <li key={photo.id}>
                    <button type="button" onClick={() => setOpenIndex(i)} className="group block w-full text-left" aria-label={`Open image: ${photo.caption}`}>
                      <FrameImage photo={photo} fill hoverZoom sizes="(min-width: 640px) 22vw, 45vw" className="aspect-[4/5]" />
                      <span className="mt-2 block truncate text-xs text-mist">{photo.caption}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {state.kind === "done" && <Lightbox photos={state.photos} index={openIndex} onClose={() => setOpenIndex(null)} onIndexChange={setOpenIndex} />}
    </div>
  );
}
