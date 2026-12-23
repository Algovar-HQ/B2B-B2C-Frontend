// coding-standard: maintained
import { SideToolbar } from "@/components/layout";
import { Title } from "@/components/ui";
import {
  CategorySidebar,
  DiscoverySection,
  FeaturedCategories,
  FlashSale,
  HeroAds,
  HeroSlider,
  HomeBanner,
  RecommendedFeed,
  TrustStrip,
  WelcomeBar,
} from "@/features/home";
import { env } from "@/lib/env";
import { siteData } from "@/lib/site";
import {
  getCategoryGroups,
  getFeaturedCategoryTabs,
  getFlashSale,
  getHomepage,
  getRecommendedFeedProducts,
} from "@/services/homepage";

export default async function Home() {
  const [home, groups, flashSale, featuredTabs, recommendedProducts] = await Promise.all([
    getHomepage(),
    getCategoryGroups(),
    getFlashSale(),
    getFeaturedCategoryTabs(),
    getRecommendedFeedProducts(),
  ]);

  return (
    <>
      <Title level={1} className="sr-only">{env.NEXT_PUBLIC_APP_NAME}</Title>
      {/* Never narrower than 1200px from `lg`: a smaller window scrolls sideways, as on the reference site. */}
      <div className="lg:min-w-300">
        <WelcomeBar welcome={home.welcome} />
        <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-3">
          <CategorySidebar groups={groups} text={home.categoryList} browseLabel={siteData.menus.categories.browse} />
          <DiscoverySection discovery={home.discovery} trending={home.trending} />
          <HomeBanner slides={home.banner} />
        </div>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-3">
          <HeroSlider slides={home.heroSlides} />
          <HeroAds ads={home.heroAds} />
        </div>
        <TrustStrip items={home.trustStrip} />
        <FlashSale flashSale={flashSale} />
        <FeaturedCategories tabs={featuredTabs} />
        <RecommendedFeed products={recommendedProducts} text={home.feed} />
      </div>
      <SideToolbar />
    </>
  );
}
