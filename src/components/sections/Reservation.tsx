"use client";

import { useId, useState, type FormEvent } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FieldWrapper, Input, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { OrderIcon } from "@/components/ui/OrderIcon";
import { FadeIn } from "@/components/ui/FadeIn";
import { reservationSchema } from "@/lib/validation";
import { reservationLinks, formEndpoints } from "@/lib/data";
import type { FormStatus } from "@/types";

const TIME_SLOTS = [
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "date" | "time" | "partySize" | "message", string>
>;

export function Reservation() {
  const formId = useId();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      date: String(data.get("date") ?? ""),
      time: String(data.get("time") ?? ""),
      partySize: String(data.get("partySize") ?? ""),
      message: String(data.get("message") ?? ""),
      honeypot: String(data.get("company") ?? ""),
    };

    const parsed = reservationSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const { name, email, phone, date, time, partySize, message } = parsed.data;
      const res = await fetch(formEndpoints.reservation, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, phone, date, time, partySize, message }),
      });
      if (!res.ok) throw new Error("Something went wrong.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <Section id="reserve" ariaLabel="Reservation confirmation">
        <FadeIn className="rounded-card bg-bg-elevated mx-auto max-w-md border border-[var(--color-border)] p-10 text-center">
          <h2 className="font-display text-fg text-2xl">Request received</h2>
          <p className="text-fg-muted mt-3">
            Thank you — we&rsquo;ll confirm your table by email or phone shortly.
          </p>
          <Button variant="secondary" className="mt-6" onClick={() => setStatus("idle")}>
            Make another reservation
          </Button>
        </FadeIn>
      </Section>
    );
  }

  return (
    <Section id="reserve" ariaLabel="Reserve a table">
      <SectionHeading
        eyebrow="Reservations"
        title="Reserve a table"
        description="For parties of 8 or more, please call us directly."
      />

      <FadeIn className="mx-auto mt-8 max-w-2xl text-center">
        <p className="text-fg-muted text-sm">Prefer to book instantly instead?</p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {reservationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-pill hover:bg-bg-elevated text-fg inline-flex items-center gap-2 border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium transition-colors"
            >
              <OrderIcon name={link.name} />
              {link.name}
            </a>
          ))}
        </div>
      </FadeIn>

      <FadeIn className="mx-auto mt-8 max-w-2xl">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {/* Honeypot field — hidden from real users, catches simple bots */}
          <div className="absolute top-0 -left-[9999px]" aria-hidden="true">
            <label htmlFor={`${formId}-company`}>Company</label>
            <input
              id={`${formId}-company`}
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <FieldWrapper label="Full name" htmlFor={`${formId}-name`} error={errors.name}>
            <Input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              hasError={!!errors.name}
              required
            />
          </FieldWrapper>

          <FieldWrapper label="Email" htmlFor={`${formId}-email`} error={errors.email}>
            <Input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              hasError={!!errors.email}
              required
            />
          </FieldWrapper>

          <FieldWrapper label="Phone" htmlFor={`${formId}-phone`} error={errors.phone}>
            <Input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              hasError={!!errors.phone}
              required
            />
          </FieldWrapper>

          <FieldWrapper label="Party size" htmlFor={`${formId}-partySize`} error={errors.partySize}>
            <Input
              id={`${formId}-partySize`}
              name="partySize"
              type="number"
              min={1}
              max={20}
              defaultValue={2}
              hasError={!!errors.partySize}
              required
            />
          </FieldWrapper>

          <FieldWrapper label="Date" htmlFor={`${formId}-date`} error={errors.date}>
            <Input
              id={`${formId}-date`}
              name="date"
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              hasError={!!errors.date}
              required
            />
          </FieldWrapper>

          <FieldWrapper label="Time" htmlFor={`${formId}-time`} error={errors.time}>
            <select
              id={`${formId}-time`}
              name="time"
              defaultValue=""
              required
              aria-invalid={!!errors.time}
              className="focus-ring bg-bg text-fg w-full rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-sm"
            >
              <option value="" disabled>
                Select a time
              </option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </FieldWrapper>

          <FieldWrapper
            label="Special requests (optional)"
            htmlFor={`${formId}-message`}
            error={errors.message}
            className="sm:col-span-2"
          >
            <Textarea
              id={`${formId}-message`}
              name="message"
              rows={4}
              hasError={!!errors.message}
            />
          </FieldWrapper>

          {serverError && (
            <p role="alert" className="text-rust-600 text-sm sm:col-span-2">
              {serverError}
            </p>
          )}

          <div className="sm:col-span-2">
            <Button
              type="submit"
              size="lg"
              disabled={status === "submitting"}
              className="w-full sm:w-auto"
            >
              {status === "submitting" ? "Sending…" : "Request Reservation"}
            </Button>
          </div>
        </form>
      </FadeIn>
    </Section>
  );
}
