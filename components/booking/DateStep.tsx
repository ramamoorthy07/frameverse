"use client";

import { useCallback, useState } from "react";
import { Calendar } from "@/components/booking/Calendar";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { CheckboxField } from "@/components/ui/Field";
import { fetchAvailability } from "@/services/booking";
import type { StepProps } from "@/components/booking/types";

type AvailabilityState =
  | { status: "loading" }
  | { status: "ready"; connected: boolean; unavailable: string[] }
  | { status: "error"; message: string };

export function DateStep({ draft, errors, update }: StepProps) {
  const [availability, setAvailability] = useState<AvailabilityState>({ status: "loading" });

  const loadMonth = useCallback(async (month: string) => {
    setAvailability({ status: "loading" });
    const result = await fetchAvailability(month);
    setAvailability(
      result.ok
        ? { status: "ready", connected: result.data.connected, unavailable: result.data.unavailableDates }
        : { status: "error", message: result.error },
    );
  }, []);

  const selectedLabel = draft.date
    ? new Date(`${draft.date}T00:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : null;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 id="date-heading" className="font-display text-display-sm text-ivory">
          When is your preferred date?
        </h2>
        <p className="mt-3 text-mist">
          This is a preferred date, not a reservation. The studio confirms availability personally after reviewing your request.
        </p>

        <div className="mt-8 space-y-4">
          {availability.status === "loading" && (
            <p className="flex items-center gap-2 text-sm text-mist">
              <Spinner label="Checking availability" /> Checking availability…
            </p>
          )}
          {availability.status === "ready" && !availability.connected && (
            <Alert tone="notice" title="Live availability isn't connected yet">
              All future dates can be requested. Your date will only be held once the studio confirms it with you.
            </Alert>
          )}
          {availability.status === "error" && (
            <Alert tone="error" title="Couldn't check availability">
              {availability.message} You can still choose a preferred date.
            </Alert>
          )}
          {selectedLabel && (
            <p className="text-sm text-ivory" aria-live="polite">
              Selected: <span className="text-gold">{selectedLabel}</span>
            </p>
          )}
          <CheckboxField
            id="flexibleDates"
            checked={draft.flexibleDates}
            onChange={(e) => update("flexibleDates", e.target.checked)}
            label="My dates are flexible. Suggest alternatives if this one isn't available."
          />
        </div>
      </div>

      <div className="lg:col-span-7">
        <Calendar
          value={draft.date}
          onChange={(value) => update("date", value)}
          onMonthChange={loadMonth}
          unavailable={availability.status === "ready" ? availability.unavailable : []}
          labelledBy="date-heading"
          invalid={!!errors.date}
        />
        {errors.date && <p className="mt-3 text-sm text-danger">{errors.date}</p>}
      </div>
    </div>
  );
}
