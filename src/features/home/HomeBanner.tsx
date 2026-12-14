// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/common";
import { Paragraph, Title } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { BannerSlide } from "@/types/homepage";

const tones = {
  deal: { surface: "bg-home-banner-deal", title: "text-menu-deal-accent" },
  info: { surface: "bg-menu-info", title: "text-menu-info-foreground" },
  sell: { surface: "bg-(image:--surface-menu-sell)", title: "text-menu-sell-action" },
} satisfies Record<BannerSlide["tone"], { surface: string; title: string }>;

/** Banner right of the cards: each slide is one link, with a title on top, a picture and a button. */
export default function HomeBanner({ slides }: { slides: BannerSlide[] }) {
  return (
    <Carousel lightSlides className="h-76 w-full shrink-0 rounded-xl lg:w-95">
      {slides.map((slide) => (
        <Link
          key={slide.title}
          href={slide.cta.href}
          className={cn(
            "group/slide flex h-full flex-col items-center px-5 pt-5 pb-8 text-center text-media-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
            tones[slide.tone].surface,
          )}
        >
          {/* `text-tab` sits on its own span: `cn` would drop it next to a text color. */}
          <Title level={1} as="p" className={cn("leading-8.5 font-bold", tones[slide.tone].title)}>
            <span className="text-tab">{slide.title}</span>
          </Title>
          <Paragraph className="mt-1">{slide.text}</Paragraph>
          <span className="relative my-3 w-full flex-1">
            <Image src={slide.image} alt="" fill sizes="380px" className="object-contain" />
          </span>
          <span className="inline-flex h-10 min-w-50 items-center justify-center rounded-full bg-media px-8 text-lg font-semibold shadow-float group-hover/slide:underline">
            {slide.cta.label}
          </span>
        </Link>
      ))}
    </Carousel>
  );
}
