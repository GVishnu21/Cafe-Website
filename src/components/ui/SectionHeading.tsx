import { cn } from "@/lib/utils";
import { FadeIn } from "./FadeIn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <FadeIn
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-gold-600 mb-3 text-sm font-semibold tracking-[0.18em] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl leading-[1.1] text-balance sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="text-fg-muted mt-4 text-base leading-relaxed sm:text-lg">{description}</p>
      )}
    </FadeIn>
  );
}
