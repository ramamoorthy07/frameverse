import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Alert } from "@/components/ui/Feedback";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={[title]} />
      <div className="container-luxe pb-[var(--spacing-section)]">
        <Alert tone="notice" title="Template document" className="mb-12 max-w-3xl">
          This page is a starting template and has not been reviewed by a lawyer. Please have it checked before relying on it.
        </Alert>
        <div className="max-w-3xl space-y-6 text-mist [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-ivory [&_a]:text-gold [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </>
  );
}
