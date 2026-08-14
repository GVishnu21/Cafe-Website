"use client";

import { useEffect, useState } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { site, hours } from "@/lib/data";
import { cn } from "@/lib/utils";

export function LocationHours() {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    // This page is statically prerendered, so "today" must be computed on the
    // client at view time rather than baked in at build time.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTodayIndex((new Date().getDay() + 6) % 7);
  }, []);

  return (
    <Section id="location" ariaLabel="Location and hours">
      <SectionHeading eyebrow="Visit" title="Find us in Nagole" />

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <FadeIn>
          <div className="rounded-card overflow-hidden border border-[var(--color-border)]">
            <iframe
              title={`Map showing the location of ${site.name}`}
              src={site.address.embedSrc}
              className="h-72 w-full sm:h-96"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="text-fg-muted mt-6 space-y-2">
            <p className="text-fg font-medium">{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <p>
              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="focus-ring hover:text-fg"
              >
                {site.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="focus-ring hover:text-fg">
                {site.email}
              </a>
            </p>
          </div>

          <Button
            href={site.address.mapsLink}
            variant="secondary"
            className="mt-6"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
          </Button>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h3 className="font-display text-fg text-xl">Opening Hours</h3>
          <dl className="mt-5 divide-y divide-[var(--color-border)]">
            {hours.map((entry, i) => (
              <div
                key={entry.day}
                className={cn(
                  "flex items-center justify-between py-3",
                  i === todayIndex && "text-gold-600",
                )}
              >
                <dt className={cn("font-medium", i === todayIndex ? "text-gold-600" : "text-fg")}>
                  {entry.day}
                  {i === todayIndex && (
                    <span className="rounded-pill bg-gold/15 ml-2 px-2 py-0.5 text-xs font-semibold tracking-wide uppercase">
                      Today
                    </span>
                  )}
                </dt>
                <dd className={i === todayIndex ? "text-gold-600" : "text-fg-muted"}>
                  {entry.hours}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </Section>
  );
}
