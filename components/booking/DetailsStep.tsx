import Link from "next/link";
import { CheckboxField, TextAreaField, TextField } from "@/components/ui/Field";
import type { StepProps } from "@/components/booking/types";

export function DetailsStep({ draft, errors, update }: StepProps) {
  return (
    <div>
      <h2 className="font-display text-display-sm text-ivory">Tell us about you</h2>
      <p className="mt-3 text-mist">We&apos;ll only use these details to respond to your request.</p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <TextField
          id="name"
          label="Full name"
          required
          autoComplete="name"
          value={draft.name}
          onChange={(e) => update("name", e.target.value)}
          error={errors.name}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={draft.email}
          onChange={(e) => update("email", e.target.value)}
          error={errors.email}
        />
        <TextField
          id="phone"
          label="Phone / WhatsApp"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder="+91"
          value={draft.phone}
          onChange={(e) => update("phone", e.target.value)}
          error={errors.phone}
        />
        <TextField
          id="location"
          label="Event location"
          autoComplete="address-level2"
          placeholder="City or venue"
          value={draft.location}
          onChange={(e) => update("location", e.target.value)}
          error={errors.location}
        />
        <div className="md:col-span-2">
          <TextAreaField
            id="message"
            label="Anything else we should know?"
            placeholder="Guest count, events, the feeling you'd love your photographs to have…"
            value={draft.message}
            onChange={(e) => update("message", e.target.value)}
            error={errors.message}
            hint={`${draft.message.length}/1000`}
          />
        </div>
        <div className="md:col-span-2">
          <CheckboxField
            id="consent"
            checked={draft.consent}
            onChange={(e) => update("consent", e.target.checked)}
            error={errors.consent}
            label={
              <>
                I agree that Vizha Studio may contact me about this request by phone, WhatsApp or email, as described in the{" "}
                <Link href="/privacy" className="text-gold underline underline-offset-2" target="_blank">
                  privacy policy
                </Link>
                .
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}
