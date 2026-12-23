"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { cn } from "@/lib/cn";
import { aiAssistant } from "@/services/ai";
import type { AssistantMessage, AssistantResponse } from "@/types/ai";

type Entry = AssistantMessage & { links?: AssistantResponse["links"] };

const greeting: Entry = {
  role: "assistant",
  content: "Hello! I'm a demo assistant. Ask me about services, what to wear, posing, or how booking works.",
};

export function StudioAssistant() {
  const [entries, setEntries] = useState<Entry[]>([greeting]);
  const [suggestions, setSuggestions] = useState(["Which package suits me?", "What should we wear?", "Is my date available?"]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [entries, pending]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || pending) return;
    const next: Entry[] = [...entries, { role: "user", content }];
    setEntries(next);
    setInput("");
    setError(null);
    setPending(true);
    const result = await aiAssistant(next.slice(-10).map(({ role, content }) => ({ role, content })));
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setEntries((current) => [...current, { role: "assistant", content: result.data.reply, links: result.data.links }]);
    setSuggestions(result.data.suggestions);
  };

  return (
    <div className="flex h-[32rem] flex-col border border-line bg-ink-2">
      <div ref={logRef} role="log" aria-live="polite" aria-label="Assistant conversation" className="flex-1 space-y-4 overflow-y-auto p-5" data-lenis-prevent>
        {entries.map((entry, i) => (
          <div key={i} className={cn("flex", entry.role === "user" ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[85%] px-4 py-3 text-sm leading-relaxed", entry.role === "user" ? "bg-gold text-ink" : "bg-ink-3 text-ivory")}>
              <span className="sr-only">{entry.role === "user" ? "You:" : "Assistant:"}</span>
              {entry.content}
              {entry.links && entry.links.length > 0 && (
                <span className="mt-3 flex flex-wrap gap-3">
                  {entry.links.map((link) =>
                    link.href.startsWith("http") ? (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">
                        {link.label}
                      </a>
                    ) : (
                      <Link key={link.href} href={link.href} className="text-gold underline underline-offset-4">
                        {link.label}
                      </Link>
                    ),
                  )}
                </span>
              )}
            </div>
          </div>
        ))}
        {pending && (
          <p className="flex items-center gap-2 text-sm text-mist">
            <Spinner label="Assistant is replying" /> Thinking…
          </p>
        )}
      </div>
      {error && (
        <div className="px-5 pb-3">
          <Alert tone="error">{error}</Alert>
        </div>
      )}
      <div className="flex flex-wrap gap-2 px-5 pb-3">
        {suggestions.map((s) => (
          <button key={s} type="button" onClick={() => send(s)} disabled={pending} className="min-h-9 border border-line px-3 text-xs text-mist hover:border-gold hover:text-ivory">
            {s}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-line p-3"
      >
        <label htmlFor="assistant-input" className="sr-only">
          Ask the assistant
        </label>
        <input
          id="assistant-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={600}
          placeholder="Ask a question…"
          className="min-h-11 flex-1 bg-transparent px-2 text-ivory placeholder:text-mist/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending || !input.trim()}
          aria-label="Send message"
          className="inline-flex size-11 items-center justify-center bg-gold text-ink transition-colors hover:bg-gold-soft disabled:opacity-40"
        >
          <ArrowUp aria-hidden="true" className="size-4" />
        </button>
      </form>
    </div>
  );
}
