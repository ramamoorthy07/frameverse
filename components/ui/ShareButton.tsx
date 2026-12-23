"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface ShareButtonProps {
  title: string;
  text?: string;
  /** Absolute or root-relative URL. Defaults to the current page. */
  url?: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
}

type Status = "idle" | "copied" | "error";

export function ShareButton({ title, text, url, label = "Share collection", className, iconOnly = false }: ShareButtonProps) {
  const [status, setStatus] = useState<Status>("idle");

  const share = async () => {
    const shareUrl = new URL(url ?? window.location.href, window.location.origin).toString();
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setStatus("copied");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
    }
    window.setTimeout(() => setStatus("idle"), 2500);
  };

  const message = status === "copied" ? "Link copied" : status === "error" ? "Could not share" : label;

  return (
    <button
      type="button"
      onClick={share}
      aria-label={iconOnly ? message : undefined}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-[0.75rem] uppercase tracking-[0.2em] text-ivory transition-colors hover:text-gold",
        iconOnly && "size-11 justify-center",
        className,
      )}
    >
      {status === "copied" ? <Check aria-hidden="true" className="size-4 text-gold" /> : <Share2 aria-hidden="true" className="size-4" />}
      {!iconOnly && <span>{message}</span>}
      <span className="sr-only" aria-live="polite">
        {status !== "idle" ? message : ""}
      </span>
    </button>
  );
}
