// coding-standard: maintained
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Paragraph, Text, Title } from "@/components/ui";
import { cn, sanitize } from "@/lib/utils";
import type { CtaCard, MarketplaceCtaData } from "@/types/homepage";

/** Three static calls to action: one for each way people use the marketplace. */
export default function MarketplaceCta({ cta }: { cta?: MarketplaceCtaData }) {
  const cards = sanitize(cta?.cards, "array");
  if (cards.length === 0) return null;

  return (
    <section aria-label={cta?.label} className="mx-auto mt-10 w-full max-w-page px-4 sm:px-6">
      <Title level={2} className="mb-4 font-bold">{cta?.title}</Title>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {cards.map((card) => (
          <CtaCardLink key={card?.href} card={card} />
        ))}
      </div>
    </section>
  );
}

function CtaCardLink({ card }: { card?: CtaCard }) {
  if (!card?.href || !card?.image) return null;

  return (
    <Link
      href={card.href}
      className={cn(
        "group relative flex h-44 min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-border bg-surface px-4 shadow-surface transition-shadow duration-fast hover:shadow-float focus-visible:outline-2 focus-visible:outline-ring",
        card?.reverse && "flex-row-reverse",
      )}
    >
      <div className="relative h-32 w-1/2 shrink-0 overflow-hidden rounded-lg bg-media">
        <Image
          src={card.image}
          alt={card.imageAlt ?? ""}
          fill
          sizes="(max-width: 768px) 45vw, 30vw"
          className="object-cover transition-transform duration-slow group-hover:scale-105"
        />
      </div>
      <div className="flex h-32 min-w-0 flex-1 flex-col">
        <Text size="xs" tone="primary" className="font-semibold tracking-wide uppercase">{card?.eyebrow}</Text>
        <Title level={3} as="p" className="mt-1 font-bold">{card?.title}</Title>
        <Paragraph tone="muted" className="mt-1 leading-4.5">{card?.text}</Paragraph>
        <Text size="sm" tone="primary" strong className="mt-auto inline-flex items-center gap-1 pt-2">
          {card?.cta}
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-fast group-hover:translate-x-0.5" />
        </Text>
      </div>
    </Link>
  );
}
