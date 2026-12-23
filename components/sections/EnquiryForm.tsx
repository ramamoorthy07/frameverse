"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { services } from "@/data/services";
import { enquirySchema, fieldErrors, type EnquiryInput } from "@/lib/validation";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";
import { submitEnquiry } from "@/services/booking";

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success" } | { kind: "error"; message: string };

const empty: EnquiryInput = { name: "", email: "", phone: "", service: "", message: "" };

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryInput>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (key: keyof EnquiryInput) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [key]: event.target.value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      event.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setStatus({ kind: "submitting" });
    const result = await submitEnquiry(parsed.data);
    if (result.ok) {
      setStatus({ kind: "success" });
      setValues(empty);
      return;
    }
    setErrors(result.fieldErrors ?? {});
    setStatus({ kind: "error", message: result.error });
  };

  if (status.kind === "success") {
    return (
      <Alert tone="success" title="Message received">
        Thank you for reaching out. Your message has been saved and the studio will reply by email or phone. For anything
        urgent, please{" "}
        <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" className="text-gold underline">
          message us on WhatsApp
        </a>
        .
      </Alert>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 md:grid-cols-2">
      <TextField id="enquiry-name" label="Name" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
      <TextField id="enquiry-email" label="Email" type="email" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
      <TextField id="enquiry-phone" label="Phone (optional)" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
      <SelectField id="enquiry-service" label="Service (optional)" value={values.service} onChange={set("service")} error={errors.service}>
        <option value="">Not sure yet</option>
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.title}
          </option>
        ))}
      </SelectField>
      <div className="md:col-span-2">
        <TextAreaField id="enquiry-message" label="Message" required value={values.message} onChange={set("message")} error={errors.message} rows={5} />
      </div>
      {status.kind === "error" && (
        <div className="md:col-span-2">
          <Alert tone="error" title="Your message was not sent">
            {status.message}
          </Alert>
        </div>
      )}
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={status.kind === "submitting"} aria-busy={status.kind === "submitting"}>
          {status.kind === "submitting" ? (
            <>
              <Spinner label="Sending" /> Sending…
            </>
          ) : (
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
}
