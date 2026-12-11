// coding-standard: maintained
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { carouselArrowClassName } from "@/components/common/Carousel";
import { Button, Text, Title } from "@/components/ui";
import { useLoop } from "@/hooks/use-loop";
import { useSwipe } from "@/hooks/use-swipe";
import { cn } from "@/lib/utils";

export type DiscoveryCard = {
  label: string;
  title?: string;
  /** Gray title, for a category rather than a search. */
  mutedTitle?: boolean;
  image: string;
  imageAlt?: string;
  price?: string;
  href: string;
};

type DiscoveryCarouselProps = { cards: DiscoveryCard[]; previousLabel: string; nextLabel: string };

/** Cards side by side; the arrows move them on by this many. */
const VISIBLE = 2;

/** Two cards at a time that loop without an end; a swipe moves them on a touch screen. */
export default function DiscoveryCarousel({ cards, previousLabel, nextLabel }: DiscoveryCarouselProps) {
  const { slots, index, moving, move, settle } = useLoop(cards.length, VISIBLE);
  const swipe = useSwipe((direction) => {
    if (cards.length > VISIBLE) move(direction * VISIBLE);
  });

  return (
    <div className="group relative min-w-0 flex-1 overflow-hidden">
      <ul
        {...swipe}
        onTransitionEnd={settle}
        className={cn("flex h-76", moving && "transition-transform duration-slide ease-standard")}
        style={{ transform: `translateX(-${(index * 100) / VISIBLE}%)` }}
      >
        {slots.map((item) => cards[item]).map((card, slot) => (
          <li key={slot} inert={slot < index || slot >= index + VISIBLE} className="w-1/2 shrink-0 pr-3">
            <Link
              href={card.href}
              className="flex h-full flex-col rounded-xl bg-surface-muted p-4 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Title level={2} as="p" className={cn("truncate text-base leading-5.5 sm:text-xl sm:leading-6.5", card.price && "font-bold")}>
                {card.label}
              </Title>
              <Text className={cn("mt-0.5 min-h-5.5 truncate text-sm leading-5.5 font-semibold sm:text-base", card.mutedTitle && "text-muted-foreground")}>
                {card.title}
              </Text>
              <span className="relative mt-3 min-h-0 flex-1 overflow-hidden rounded-xl bg-media">
                <Image src={card.image} alt={card.imageAlt ?? ""} fill sizes="250px" className="object-contain p-4" />
                {card.price && (
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-media px-2 py-0.5 text-sm leading-5.5 font-bold whitespace-nowrap sm:text-base text-media-foreground shadow-float">
                    {card.price}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {cards.length > VISIBLE && (
        <>
          <Button variant="ghost" size="icon" aria-label={previousLabel} onClick={() => move(-VISIBLE)} className={cn(carouselArrowClassName, "left-2 size-11")}>
            <ChevronLeft aria-hidden="true" className="size-6" />
          </Button>
          <Button variant="ghost" size="icon" aria-label={nextLabel} onClick={() => move(VISIBLE)} className={cn(carouselArrowClassName, "right-4 size-11")}>
            <ChevronRight aria-hidden="true" className="size-6" />
          </Button>
        </>
      )}
    </div>
  );
}
