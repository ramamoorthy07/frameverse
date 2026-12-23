import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: `The terms that apply when you use the ${site.name} website and services.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>By using this website you agree to these terms.</p>
      <h2>Booking requests</h2>
      <p>
        Submitting a booking request does not create a confirmed booking. A booking is confirmed only when {site.name} confirms
        availability and the agreed terms with you directly.
      </p>
      <h2>Copyright</h2>
      <p>
        Photographs on this website are protected by copyright. Studio photographs belong to {site.name}; stock photographs
        belong to their credited photographers and are used under the Unsplash License. Please do not reuse images without
        permission.
      </p>
      <h2>Client galleries</h2>
      <p>
        Access codes for private galleries are personal. Downloaded images are licensed for personal use unless otherwise
        agreed in writing.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
