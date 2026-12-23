import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains how {site.name} handles the information you share when you use this website, send an enquiry or
        request a booking.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit in forms: your name, email address, phone number, event details and message.</li>
        <li>For private client galleries: your email address and the favourites you select.</li>
        <li>Basic technical information needed to run the website securely, such as request logs.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry or booking request and to arrange your session.</li>
        <li>To provide access to your private gallery and remember your selections.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Retention</h2>
      <p>We keep enquiry and booking information only as long as needed to respond to you and fulfil our services.</p>
      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete your information at any time by emailing{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
      <h2>Third-party services</h2>
      <p>
        Some photographs are served from Unsplash, and WhatsApp links open WhatsApp, which has its own privacy policy.
      </p>
    </LegalPage>
  );
}
