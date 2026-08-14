"use client";

import { useId, useState, type FormEvent } from "react";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { Input } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { newsletterSchema } from "@/lib/validation";
import { formEndpoints } from "@/lib/data";
import type { FormStatus } from "@/types";

export function Newsletter() {
  const formId = useId();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      email: String(data.get("email") ?? ""),
      honeypot: String(data.get("website") ?? ""),
    };

    const parsed = newsletterSchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email.");
      return;
    }

    setError(null);
    setStatus("submitting");
    try {
      const res = await fetch(formEndpoints.newsletter, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: parsed.data.email }),
      });
      if (!res.ok) throw new Error("Something went wrong.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <Section ariaLabel="Newsletter signup" className="py-16">
      <FadeIn className="rounded-card bg-bg-elevated mx-auto max-w-xl border border-[var(--color-border)] p-8 text-center sm:p-10">
        <h2 className="font-display text-fg text-2xl">Stay in the loop</h2>
        <p className="text-fg-muted mt-2">
          New menu drops, seasonal specials, and the occasional free pastry day.
        </p>

        {status === "success" ? (
          <p role="status" className="text-sage mt-6 font-medium">
            You&rsquo;re on the list — check your inbox for a confirmation.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <div className="absolute top-0 -left-[9999px]" aria-hidden="true">
              <label htmlFor={`${formId}-website`}>Website</label>
              <input
                id={`${formId}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <label htmlFor={`${formId}-email`} className="sr-only">
              Email address
            </label>
            <Input
              id={`${formId}-email`}
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              hasError={!!error}
              className="flex-1"
            />
            <Button type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Joining…" : "Subscribe"}
            </Button>
          </form>
        )}
        {error && (
          <p role="alert" className="text-rust-600 mt-2 text-sm">
            {error}
          </p>
        )}
      </FadeIn>
    </Section>
  );
}
