"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, 6000);
    return () => window.clearInterval(id);
  }, [paused, next]);

  const current = testimonials[index];

  return (
    <Section id="testimonials" className="bg-bg-elevated" ariaLabel="Customer testimonials">
      <SectionHeading eyebrow="Reviews" title="What regulars say" />

      <div
        className="relative mx-auto mt-12 max-w-2xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer testimonials"
      >
        <div className="relative min-h-[220px] sm:min-h-[190px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="text-center"
            >
              <StarRating rating={current.rating} className="flex justify-center text-lg" />
              <blockquote className="font-display text-fg mt-4 text-xl leading-snug text-balance sm:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-center gap-3">
                <Image
                  src={current.avatar}
                  alt=""
                  width={44}
                  height={44}
                  className="rounded-full"
                />
                <span className="text-left">
                  <span className="text-fg block text-sm font-semibold">{current.name}</span>
                  <span className="text-fg-muted block text-xs">{current.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="focus-ring text-fg hover:bg-bg inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 6l-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial from ${t.name}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "focus-ring h-2.5 w-2.5 rounded-full transition-colors",
                  i === index ? "bg-gold-600" : "bg-[var(--color-border)]",
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="focus-ring text-fg hover:bg-bg inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </Section>
  );
}
