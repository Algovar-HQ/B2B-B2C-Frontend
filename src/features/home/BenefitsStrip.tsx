import { Check } from "lucide-react";
import type { Benefit } from "@/types";

export default function BenefitsStrip({ items }: { items: Benefit[] }) {
  return (
    <section
      aria-label="Buyer benefits"
      className="rounded-surface border border-border bg-surface-muted px-4 py-3 sm:px-6"
    >
      <div className="grid gap-3 text-xs sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="flex items-start gap-2.5">
            <Check
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-foreground">{item.title}</p>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
