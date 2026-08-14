import type { DietaryTag } from "@/types";
import { cn } from "@/lib/utils";

const LABELS: Record<DietaryTag, { label: string; abbr: string }> = {
  vegan: { label: "Vegan", abbr: "VG" },
  "gluten-free": { label: "Gluten-free", abbr: "GF" },
  vegetarian: { label: "Vegetarian", abbr: "V" },
  "contains-nuts": { label: "Contains nuts", abbr: "N" },
};

export function DietaryBadge({ tag }: { tag: DietaryTag }) {
  const { label, abbr } = LABELS[tag];
  return (
    <span
      title={label}
      aria-label={label}
      className={cn(
        "text-sage inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-[var(--color-border)] px-1 text-[10px] font-semibold tracking-wide",
      )}
    >
      {abbr}
    </span>
  );
}
