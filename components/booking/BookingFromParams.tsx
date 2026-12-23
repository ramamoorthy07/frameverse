"use client";

import { useSearchParams } from "next/navigation";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { isCategorySlug } from "@/data/categories";

export function BookingFromParams() {
  const params = useSearchParams();
  const service = params.get("service");
  return (
    <BookingWizard
      key={`${service}-${params.get("package")}`}
      initialService={isCategorySlug(service) ? service : undefined}
      initialPackage={params.get("package") ?? undefined}
    />
  );
}
