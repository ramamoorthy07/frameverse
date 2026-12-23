import { Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${site.name} by phone, WhatsApp or email to discuss your wedding, celebration or portrait session.`,
  path: "/contact",
});

const channels = [
  { label: "Call", value: site.contact.phoneDisplay, href: site.contact.phoneHref, Icon: Phone },
  { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, Icon: Mail },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={["Tell us about", "your moment"]}
        description="Share a few details and we'll be in touch. For the quickest reply, message us on WhatsApp."
      >
        <Button href={whatsappLink(defaultEnquiryMessage)} external size="lg" magnetic>
          <WhatsAppIcon size={16} /> Chat on WhatsApp
        </Button>
      </PageHeader>

      <section aria-label="Contact details and form" className="container-luxe grid gap-16 pb-[var(--spacing-section)] lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <ul className="divide-y divide-line border-y border-line">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a href={href} className="group flex items-center gap-5 py-6">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-gold" strokeWidth={1.25} />
                  <span>
                    <span className="block text-eyebrow uppercase text-mist">{label}</span>
                    <span className="mt-1 block break-all font-display text-2xl text-ivory transition-colors group-hover:text-gold">{value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-6">
                <InstagramIcon size={20} className="shrink-0 text-gold" />
                <span>
                  <span className="block text-eyebrow uppercase text-mist">Instagram</span>
                  <span className="mt-1 block font-display text-2xl text-ivory transition-colors group-hover:text-gold">Follow our work</span>
                </span>
              </a>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <h2 className="mb-10 font-display text-display-sm text-ivory">Send a message</h2>
          <EnquiryForm />
        </Reveal>
      </section>
    </>
  );
}
