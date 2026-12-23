import { Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { categoryLabel } from "@/data/categories";
import { whatsappLink } from "@/lib/whatsapp";
import type { BookingDraft } from "@/components/booking/types";

export function BookingResult({ reference, draft }: { reference: string; draft: BookingDraft }) {
  const message = `Hello Vizha Studio, I just sent booking request ${reference} for ${
    draft.service ? categoryLabel(draft.service) : "a session"
  } on ${draft.date}. Looking forward to hearing about availability.`;

  return (
    <div role="status" className="mx-auto flex max-w-2xl flex-col items-center py-10 text-center">
      <span className="inline-flex size-16 items-center justify-center rounded-full border border-gold/50 text-gold">
        <Clock aria-hidden="true" className="size-7" strokeWidth={1.25} />
      </span>
      <p className="mt-8 text-eyebrow uppercase text-gold">Request received · Awaiting confirmation</p>
      <h2 className="mt-4 font-display text-display-sm text-ivory">Thank you, {draft.name.split(" ")[0]}.</h2>
      <p className="mt-6 text-lead text-mist">
        Your booking request has been saved with reference <strong className="font-medium text-ivory">{reference}</strong>.
        This is <strong className="font-medium text-ivory">not yet a confirmed booking</strong>. The studio will review your
        request and contact you to confirm availability for your preferred date.
      </p>
      <p className="mt-4 text-sm text-mist">For a faster reply, you can also share your reference on WhatsApp.</p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Button href={whatsappLink(message)} external size="lg">
          <WhatsAppIcon size={16} /> Follow up on WhatsApp
        </Button>
        <Button href="/portfolio" size="lg" variant="outline">
          Explore the portfolio
        </Button>
      </div>
    </div>
  );
}
