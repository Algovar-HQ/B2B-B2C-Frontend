// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Button, Text, Title } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { HeroAd } from "@/types/homepage";

export type HeroAdsProps = {
  ads: HeroAd[];
};

const tones = {
  deal: { surface: "bg-home-banner-deal", eyebrow: "text-menu-deal-accent" },
  info: { surface: "bg-menu-info", eyebrow: "text-menu-info-foreground" },
  sell: { surface: "bg-(image:--surface-menu-sell)", eyebrow: "text-menu-sell-action" },
} satisfies Record<HeroAd["tone"], { surface: string; eyebrow: string }>;

/** Stacked promotional ad cards on the right side of the home hero. */
export default function HeroAds({ ads }: HeroAdsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:h-112 lg:w-84 lg:shrink-0 lg:grid-cols-1 lg:grid-rows-2">
      {ads.map((ad) => (
        <article
          key={ad.title}
          className={cn(
            "flex min-w-0 items-center justify-between gap-3 overflow-hidden rounded-xl border border-border p-4 text-media-foreground shadow-surface",
            tones[ad.tone].surface,
          )}
        >
          <div className="flex min-w-0 flex-1 flex-col items-start">
            <Text size="xs" strong className={tones[ad.tone].eyebrow}>
              {ad.eyebrow}
            </Text>
            <Title level={4} as="h2" className="mt-1 line-clamp-2 text-media-foreground">
              {ad.title}
            </Title>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-3 border-border-strong bg-media text-media-foreground hover:bg-surface-muted"
            >
              <Link href={ad.cta.href}>{ad.cta.label}</Link>
            </Button>
          </div>
          <div className="relative size-28 shrink-0 overflow-hidden rounded-surface bg-media sm:size-36">
            <Image
              src={ad.image}
              alt={ad.imageAlt}
              fill
              sizes="144px"
              className="object-cover"
            />
          </div>
        </article>
      ))}
    </div>
  );
}
