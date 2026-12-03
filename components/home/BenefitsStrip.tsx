// coding-standard: maintained
import type { Benefit } from "@/types/homepage";

export default function BenefitsStrip({ items }: { items: Benefit[] }) {
  return (
    <section
      aria-label="Buyer benefits"
      className="border-b border-border bg-surface-muted"
    >
      <div className="mx-auto grid max-w-page gap-2 px-6 py-3 text-xs sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="flex items-start gap-2">
            <span aria-hidden="true" className="text-primary">
              ✓
            </span>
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
