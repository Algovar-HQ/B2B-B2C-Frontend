// coding-standard: maintained
import { Check } from "lucide-react";
import { Paragraph } from "@/components/ui";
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
            <Check aria-hidden="true" className="size-4 shrink-0 text-primary" />
            <div>
              <Paragraph size="xs" strong>{item.title}</Paragraph>
              <Paragraph size="xs" tone="muted">{item.description}</Paragraph>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
