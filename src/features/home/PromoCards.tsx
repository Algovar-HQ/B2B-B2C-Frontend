// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { sanitize } from "@/lib/utils";
import type { PromoBannerCard } from "@/types/homepage";

export type PromoCardsProps = {
  cards?: PromoBannerCard[];
};

/** Three-column horizontal promotional image banner cards. */
export default function PromoCards({ cards }: PromoCardsProps) {
  return (
    <section aria-label="Featured collections" className="mt-7">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {sanitize(cards, "array").map((card) =>
          card?.image && card?.href && card?.alt ? (
            <Link
              key={card.image}
              href={card.href}
              aria-label={card.alt}
              className="group/promo relative block aspect-[16/7] w-full min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover transition-transform duration-base ease-standard group-hover/promo:scale-[1.02]"
              />
            </Link>
          ) : null,
        )}
      </div>
    </section>
  );
}
