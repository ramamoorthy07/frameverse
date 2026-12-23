"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BookingProgress } from "@/components/booking/BookingProgress";
import { BookingResult } from "@/components/booking/BookingResult";
import { DateStep } from "@/components/booking/DateStep";
import { DetailsStep } from "@/components/booking/DetailsStep";
import { PackageStep } from "@/components/booking/PackageStep";
import { ReviewStep } from "@/components/booking/ReviewStep";
import { ServiceStep } from "@/components/booking/ServiceStep";
import { emptyDraft, type BookingDraft, type BookingErrors } from "@/components/booking/types";
import { useLenisInstance } from "@/components/animations/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { findService } from "@/data/services";
import { ease } from "@/lib/tokens";
import {
  bookingRequestSchema,
  dateStepSchema,
  detailsStepSchema,
  fieldErrors,
  packageStepSchema,
  serviceStepSchema,
} from "@/lib/validation";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";
import { submitBookingRequest } from "@/services/booking";
import type { CategorySlug } from "@/types";

const STEPS = ["Service", "Date", "Package", "Details", "Review"];

const stepOfField: Record<string, number> = {
  service: 0,
  date: 1,
  flexibleDates: 1,
  packageId: 2,
  name: 3,
  email: 3,
  phone: 3,
  location: 3,
  message: 3,
  consent: 3,
};

function validateStep(step: number, draft: BookingDraft): BookingErrors {
  const checks = [
    () => serviceStepSchema.safeParse({ service: draft.service }),
    () => dateStepSchema.safeParse({ date: draft.date, flexibleDates: draft.flexibleDates }),
    () => {
      const result = packageStepSchema.safeParse({ packageId: draft.packageId });
      if (result.success && draft.service && !findService(draft.service)?.packages.some((p) => p.id === draft.packageId)) {
        return { success: false as const, manual: { packageId: "Choose a package for the selected service" } };
      }
      return result;
    },
    () => detailsStepSchema.safeParse(draft),
  ];
  if (step >= checks.length) return {};
  const result = checks[step]();
  if (result.success) return {};
  return "manual" in result ? result.manual : fieldErrors(result.error);
}

interface BookingWizardProps {
  initialService?: CategorySlug;
  initialPackage?: string;
}

export function BookingWizard({ initialService, initialPackage }: BookingWizardProps) {
  const validInitialPackage =
    initialService && initialPackage && findService(initialService)?.packages.some((p) => p.id === initialPackage)
      ? initialPackage
      : "";
  const [draft, setDraft] = useState<BookingDraft>({
    ...emptyDraft,
    service: initialService ?? "",
    packageId: validInitialPackage,
  });
  const [step, setStep] = useState(initialService ? 1 : 0);
  const [direction, setDirection] = useState(1);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const lenis = useLenisInstance();

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 100;
    if (lenis) lenis.scrollTo(top, { duration: 0.8 });
    else window.scrollTo({ top, behavior: "smooth" });
    el.focus({ preventScroll: true });
  }, [step, receipt, lenis]);

  const update: <K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) => void = (key, value) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    setSubmitError(null);
  };

  const next = () => {
    const stepErrors = validateStep(step, draft);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      requestAnimationFrame(() => containerRef.current?.querySelector<HTMLElement>("[aria-invalid='true'], input")?.focus());
      return;
    }
    goTo(step + 1);
  };

  const submit = async () => {
    const parsed = bookingRequestSchema.safeParse(draft);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      goTo(Math.min(...Object.keys(errs).map((k) => stepOfField[k] ?? 4)));
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    const result = await submitBookingRequest(parsed.data);
    setSubmitting(false);
    if (result.ok) {
      setReceipt(result.data.reference);
      return;
    }
    setSubmitError(result.error);
    if (result.fieldErrors) {
      setErrors(result.fieldErrors);
      const target = Math.min(...Object.keys(result.fieldErrors).map((k) => stepOfField[k] ?? 4));
      if (target < 4) goTo(target);
    }
  };

  if (receipt) {
    return (
      <div ref={containerRef} tabIndex={-1} className="focus:outline-none">
        <BookingResult reference={receipt} draft={draft} />
      </div>
    );
  }

  const stepProps = { draft, errors, update };

  return (
    <div className="flex flex-col gap-12">
      <BookingProgress steps={STEPS} current={step} onStepClick={(i) => i < step && goTo(i)} />

      <div ref={containerRef} tabIndex={-1} className="min-h-[28rem] focus:outline-none" aria-live="polite">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            initial={{ opacity: 0, x: direction * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -30 }}
            transition={{ duration: 0.45, ease: ease.luxe }}
          >
            {step === 0 && <ServiceStep {...stepProps} />}
            {step === 1 && <DateStep {...stepProps} />}
            {step === 2 && <PackageStep {...stepProps} />}
            {step === 3 && <DetailsStep {...stepProps} />}
            {step === 4 && <ReviewStep draft={draft} onEdit={goTo} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {submitError && (
        <Alert tone="error" title="Your request was not sent">
          {submitError}{" "}
          <a href={whatsappLink(defaultEnquiryMessage)} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            Message us on WhatsApp instead
          </a>
          .
        </Alert>
      )}

      <div className="flex flex-col-reverse gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {step > 0 && (
            <Button variant="ghost" onClick={() => goTo(step - 1)} disabled={submitting} className="-ml-6">
              <ArrowLeft aria-hidden="true" className="size-4" /> Back
            </Button>
          )}
          <a
            href={whatsappLink(defaultEnquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-mist hover:text-gold"
          >
            <WhatsAppIcon size={14} /> Prefer WhatsApp?
          </a>
        </div>
        {step < STEPS.length - 1 ? (
          <Button onClick={next} size="lg">
            Continue <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        ) : (
          <Button onClick={submit} size="lg" disabled={submitting} aria-busy={submitting}>
            {submitting ? (
              <>
                <Spinner label="Sending request" /> Sending request…
              </>
            ) : (
              "Send booking request"
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
