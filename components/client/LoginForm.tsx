"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Alert, Spinner } from "@/components/ui/Feedback";
import { TextField } from "@/components/ui/Field";
import { fieldErrors, loginSchema } from "@/lib/validation";
import { signIn } from "@/services/clientGallery";

export function LoginForm({ expired = false }: { expired?: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    const parsed = loginSchema.safeParse({ email, accessCode });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setSubmitting(true);
    const result = await signIn(parsed.data.email, parsed.data.accessCode);
    if (result.ok) {
      router.replace("/client/gallery");
      router.refresh();
      return;
    }
    setSubmitting(false);
    setErrors(result.fieldErrors ?? {});
    setError(result.error);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      {expired && !error && (
        <Alert tone="notice" title="Please sign in again">
          Your session ended. Sign in to continue to your gallery.
        </Alert>
      )}
      <TextField
        id="login-email"
        label="Email address"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <TextField
        id="login-code"
        label="Access code"
        type="password"
        autoComplete="current-password"
        required
        value={accessCode}
        onChange={(e) => setAccessCode(e.target.value)}
        error={errors.accessCode}
        hint="Your access code was shared by the studio with your gallery link."
      />
      {error && (
        <Alert tone="error" title="Sign in failed">
          {error}
        </Alert>
      )}
      <Button type="submit" size="lg" disabled={submitting} aria-busy={submitting}>
        {submitting ? (
          <>
            <Spinner label="Signing in" /> Signing in…
          </>
        ) : (
          <>
            <LockKeyhole aria-hidden="true" className="size-4" /> Enter gallery
          </>
        )}
      </Button>
    </form>
  );
}
