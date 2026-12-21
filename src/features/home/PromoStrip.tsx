// coding-standard: maintained
import { ArrowRight, Truck } from "lucide-react";
import Link from "next/link";
import { Badge, Button, Paragraph, Title } from "@/components/ui";
import type { Promotion } from "@/types/homepage";

export type PromoStripProps = {
  promotion: Promotion;
};

/** Promotional shipping offer banner placed after the flash sale. */
export default function PromoStrip({ promotion }: PromoStripProps) {
  return (
    <section aria-label={promotion.eyebrow} className="mt-8">
      <div className="relative flex flex-col justify-between gap-4 overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-surface sm:flex-row sm:items-center sm:px-6">
        <div className="flex min-w-0 items-start gap-4 sm:items-center">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-surface bg-primary-subtle text-primary-text">
            <Truck aria-hidden="true" className="size-6 stroke-[1.75]" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-primary/30 bg-primary-subtle text-primary-text">
                {promotion.eyebrow}
              </Badge>
            </div>
            <Title level={3} as="h2" className="mt-1.5">
              {promotion.title}
            </Title>
            <Paragraph size="xs" tone="muted" className="mt-0.5">
              Applied at checkout on qualifying orders.
            </Paragraph>
          </div>
        </div>

        <Button asChild className="shrink-0 sm:min-w-36">
          <Link href={promotion.href}>
            {promotion.ctaLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
