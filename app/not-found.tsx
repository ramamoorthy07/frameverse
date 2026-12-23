import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-luxe flex min-h-[80svh] flex-col items-start justify-center pt-28">
      <p className="text-eyebrow uppercase text-gold">404 · Out of frame</p>
      <h1 className="mt-6 max-w-3xl text-display text-ivory">
        This moment <em className="text-gold-soft">wasn&apos;t captured.</em>
      </h1>
      <p className="mt-6 max-w-lg text-lead text-mist">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button href="/" size="lg">
          Back home
        </Button>
        <Button href="/portfolio" size="lg" variant="outline">
          View portfolio
        </Button>
      </div>
    </section>
  );
}
