// coding-standard: maintained
import { BadgeCheck, CreditCard, Headphones, ShieldCheck, Truck } from "lucide-react";
import { Paragraph, Title } from "@/components/ui";
import type { TrustItem } from "@/types/homepage";

export type TrustStripProps = {
  items: TrustItem[];
};

const icons = {
  support: Headphones,
  verified: BadgeCheck,
  payment: CreditCard,
  shield: ShieldCheck,
  shipping: Truck,
} satisfies Record<TrustItem["icon"], typeof Headphones>;

/** Horizontal row of five marketplace trust & service highlight cards. */
export default function TrustStrip({ items }: TrustStripProps) {
  return (
    <section aria-label="Marketplace benefits" className="mt-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <div
              key={item.title}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3.5 shadow-surface"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary-text">
                <Icon aria-hidden="true" className="size-5 stroke-[1.75]" />
              </span>
              <div className="min-w-0">
                <Title level={5} as="h2" className="line-clamp-1">
                  {item.title}
                </Title>
                <Paragraph size="xs" tone="muted" className="mt-0.5 line-clamp-1">
                  {item.description}
                </Paragraph>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
