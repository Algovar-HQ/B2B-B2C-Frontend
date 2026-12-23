// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/common";
import type { HeroSlide } from "@/types/homepage";

export type HeroSliderProps = {
  slides: HeroSlide[];
};

/** Pure graphic image slider in the center of the home hero. */
export default function HeroSlider({ slides }: HeroSliderProps) {
  return (
    <Carousel
      lightSlides
      className="h-64 w-full min-w-0 rounded-xl border border-border bg-surface-muted shadow-surface sm:h-80 lg:h-112 lg:flex-1"
    >
      {slides.map((slide, index) => (
        <Link
          key={slide.image}
          href={slide.href}
          aria-label={slide.alt}
          className="relative block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            preload={index === 0}
            sizes="(max-width: 1024px) 100vw, 728px"
            className="object-cover"
          />
        </Link>
      ))}
    </Carousel>
  );
}
