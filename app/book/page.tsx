import { Suspense } from "react";
import { Mail, Phone } from "lucide-react";
import { BookingFromParams } from "@/components/booking/BookingFromParams";
import { PageHeader } from "@/components/layout/PageHeader";
import { Spinner } from "@/components/ui/Feedback";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Book a Session",
  description: "Request a Vizha Studio photography session in five simple steps. The studio confirms availability personally.",
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book a Session"
        title={["Let's begin", "your story"]}
        description="Five short steps. Once you send your request, the studio reviews it and contacts you to confirm availability. Nothing is booked until then."
      />
      <section aria-label="Booking request" className="container-luxe pb-[var(--spacing-section)]">
        <div className="grid gap-16 xl:grid-cols-12">
          <div className="xl:col-span-9">
            <Suspense
              fallback={
                <p className="flex min-h-[28rem] items-center gap-3 text-mist">
                  <Spinner label="Loading booking form" /> Preparing the booking form…
                </p>
              }
            >
              <BookingFromParams />
            </Suspense>
          </div>
          <aside className="xl:col-span-3" aria-label="Other ways to reach us">
            <div className="border-t border-line pt-8 xl:sticky xl:top-28">
              <h2 className="font-sans text-eyebrow uppercase text-gold">Prefer to talk?</h2>
              <ul className="mt-6 space-y-4 text-sm text-mist">
                <li>
                  <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:text-ivory">
                    <WhatsAppIcon size={16} className="text-gold" /> WhatsApp enquiry
                  </a>
                </li>
                <li>
                  <a href={site.contact.phoneHref} className="inline-flex min-h-11 items-center gap-3 hover:text-ivory">
                    <Phone aria-hidden="true" className="size-4 text-gold" strokeWidth={1.5} /> {site.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.contact.email}`} className="inline-flex min-h-11 items-center gap-3 break-all hover:text-ivory">
                    <Mail aria-hidden="true" className="size-4 shrink-0 text-gold" strokeWidth={1.5} /> {site.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
