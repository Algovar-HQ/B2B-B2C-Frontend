// coding-standard: maintained
import { Suspense } from "react";
import { searchHref } from "@/lib/searchHref";
import { getHistory } from "@/services/history";
import type { HomepageData } from "@/types/homepage";
import DiscoveryCarousel, { type DiscoveryCard } from "./DiscoveryCarousel";

type DiscoverySectionProps = Pick<HomepageData, "discovery" | "trending">;

/** Cards between the category list and the banner: frequent searches, after the visitor's own history once it is read. */
export default function DiscoverySection({ discovery, trending }: DiscoverySectionProps) {
  const trendingCards = trending.map(({ title, image }) => ({
    label: discovery.trending,
    title,
    image,
    href: searchHref({ q: title }),
  }));

  return (
    <Suspense
      fallback={<DiscoveryCarousel cards={trendingCards} previousLabel={discovery.previous} nextLabel={discovery.next} />}
    >
      <WithHistory discovery={discovery} trendingCards={trendingCards} />
    </Suspense>
  );
}

/** The last viewed product, and the category of the one before it, in front of the frequent searches. */
async function WithHistory({ discovery, trendingCards }: { discovery: HomepageData["discovery"]; trendingCards: DiscoveryCard[] }) {
  const [latest, earlier = latest] = await getHistory();
  const historyCards: DiscoveryCard[] =
    latest && earlier
      ? [
          {
            label: discovery.history,
            image: latest.image,
            imageAlt: latest.imageAlt,
            price: latest.price,
            href: `/products/${latest.slug}`,
          },
          {
            label: discovery.keepLooking,
            title: earlier.category,
            mutedTitle: true,
            image: earlier.image,
            imageAlt: earlier.imageAlt,
            price: earlier.price,
            href: searchHref({ category: earlier.category }),
          },
        ]
      : [];

  return (
    <DiscoveryCarousel
      cards={[...historyCards, ...trendingCards]}
      previousLabel={discovery.previous}
      nextLabel={discovery.next}
    />
  );
}
