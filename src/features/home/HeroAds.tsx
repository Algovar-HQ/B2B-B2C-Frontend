// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import type { HeroAd } from "@/types/homepage";

export type HeroAdsProps = {
  ads: HeroAd[];
};

/** Stacked promotional ad image cards on the right side of the home hero. */
export default function HeroAds({ ads }: HeroAdsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:h-112 lg:w-84 lg:shrink-0 lg:grid-cols-1 lg:grid-rows-2">
      {ads.map((ad) => (
        <Link
          key={ad.image}
          href={ad.href}
          aria-label={ad.alt}
          className="group/ad relative block h-48 w-full min-w-0 overflow-hidden rounded-xl border border-border bg-surface-muted shadow-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-52 lg:h-full"
        >
          <Image
            src={ad.image}
            alt={ad.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 336px"
            className="object-cover transition-transform duration-base ease-standard group-hover/ad:scale-[1.02]"
          />
        </Link>
      ))}
    </div>
  );
}
