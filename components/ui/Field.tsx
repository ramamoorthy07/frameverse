import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full border-0 border-b border-ivory/25 bg-transparent px-0 py-3 text-base text-ivory placeholder:text-mist/60 transition-colors focus:border-gold focus:outline-none focus:ring-0 aria-[invalid=true]:border-danger";

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

function FieldShell({ id, label, error, hint, required, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-eyebrow uppercase text-mist">
        {label}
        {required && <span aria-hidden="true" className="text-gold"> *</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-xs text-mist">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & { id: string; label: string; error?: string; hint?: string };

export function TextField({ id, label, error, hint, required, className, ...props }: InputProps) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} required={required}>
      <input
        id={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, className)}
        {...props}
      />
    </FieldShell>
  );
}

type TextAreaProps = Omit<ComponentPropsWithoutRef<"textarea">, "id"> & { id: string; label: string; error?: string; hint?: string };

export function TextAreaField({ id, label, error, hint, required, className, ...props }: TextAreaProps) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} required={required}>
      <textarea
        id={id}
        required={required}
        rows={4}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "resize-y", className)}
        {...props}
      />
    </FieldShell>
  );
}

type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "id"> & { id: string; label: string; error?: string; children: ReactNode };

export function SelectField({ id, label, error, required, className, children, ...props }: SelectProps) {
  return (
    <FieldShell id={id} label={label} error={error} required={required}>
      <select
        id={id}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error)}
        className={cn(control, "appearance-none bg-ink [&>option]:bg-ink-2", className)}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}

type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "id" | "type"> & { id: string; label: ReactNode; error?: string };

export function CheckboxField({ id, label, error, className, ...props }: CheckboxProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-mist">
        <input
          id={id}
          type="checkbox"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn("mt-1 size-4 shrink-0 accent-[var(--color-gold)]", className)}
          {...props}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
