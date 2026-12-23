"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-luxe flex min-h-[80svh] flex-col items-start justify-center pt-28">
      <p className="text-eyebrow uppercase text-gold">Something went wrong</p>
      <h1 className="mt-6 max-w-3xl text-display text-ivory">We lost focus for a moment.</h1>
      <p className="mt-6 max-w-lg text-lead text-mist">Please try again. If the problem continues, contact us on WhatsApp.</p>
      <div className="mt-10 flex gap-4">
        <Button onClick={reset} size="lg">
          Try again
        </Button>
        <Button href="/" size="lg" variant="outline">
          Back home
        </Button>
      </div>
    </section>
  );
}
