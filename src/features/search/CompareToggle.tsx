// coding-standard: maintained
"use client";

import { Checkbox, Label } from "@/components/ui";
import { cn } from "@/lib/utils";
import { MAX_COMPARE, toggleCompare, useCompareStore, type CompareItem } from "@/stores/compare.store";

type CompareToggleProps = { item: CompareItem; label: string };

/** Box at the top right of a result card that adds the product to the compare bar. Its name shows on hover and once chosen. */
export default function CompareToggle({ item, label }: CompareToggleProps) {
  const items = useCompareStore((state) => state.items);
  const chosen = items.some(({ slug }) => slug === item.slug);

  return (
    <Label
      className={cn(
        "absolute top-3 right-3 z-10 flex h-8 cursor-pointer items-center gap-2 rounded-full px-1.5 text-sm font-normal group-hover:bg-surface/80 group-hover:pl-4",
        chosen && "bg-surface/80 pl-4",
      )}
    >
      <span className={cn("hidden group-hover:inline", chosen && "inline")}>{label}</span>
      <Checkbox
        checked={chosen}
        disabled={!chosen && items.length >= MAX_COMPARE}
        onChange={() => toggleCompare(item)}
        aria-label={`${label} ${item.title}`}
        className="size-5 accent-foreground"
      />
    </Label>
  );
}
