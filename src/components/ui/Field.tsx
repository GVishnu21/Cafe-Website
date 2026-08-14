import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const controlClass =
  "focus-ring w-full rounded-lg border border-[var(--color-border)] bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 transition-colors";

export function FieldWrapper({
  label,
  htmlFor,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-fg mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-rust-600 mt-1.5 text-xs">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({
  className,
  hasError,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  return (
    <input
      className={cn(controlClass, hasError && "border-rust", className)}
      aria-invalid={hasError}
      {...props}
    />
  );
}

export function Textarea({
  className,
  hasError,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  return (
    <textarea
      className={cn(controlClass, "resize-none", hasError && "border-rust", className)}
      aria-invalid={hasError}
      {...props}
    />
  );
}

export function Select({
  className,
  hasError,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }) {
  return (
    <select
      className={cn(controlClass, hasError && "border-rust", className)}
      aria-invalid={hasError}
      {...props}
    />
  );
}
