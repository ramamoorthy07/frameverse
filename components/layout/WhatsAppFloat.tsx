import { WhatsAppIcon } from "@/components/ui/Icons";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(defaultEnquiryMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-gold shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur transition-colors duration-300 hover:bg-gold hover:text-ink"
    >
      <WhatsAppIcon size={24} />
    </a>
  );
}
