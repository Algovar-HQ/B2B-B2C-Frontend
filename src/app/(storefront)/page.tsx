// coding-standard: maintained
import { SideToolbar } from "@/components/layout";
import { Title } from "@/components/ui";
import {
  CategorySidebar,
  FlashSale,
  HeroAds,
  HeroSlider,
  PromoStrip,
  RecommendedFeed,
  TrustStrip,
  WelcomeBar,
} from "@/features/home";
import { env } from "@/lib/env";
import { siteData } from "@/lib/site";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { getCategoryGroups, getFlashSale, getHomepage } from "@/services/homepage";
import { searchProducts } from "@/services/products";

export default async function Home() {
  const [home, groups, flashSale, firstPage] = await Promise.all([
    getHomepage(),
    getCategoryGroups(),
    getFlashSale(),
    searchProducts(productSearchSchema.parse({})),
  ]);

  return (
    <>
      <Title level={1} className="sr-only">{env.NEXT_PUBLIC_APP_NAME}</Title>
      {/* Never narrower than 1200px from `lg`: a smaller window scrolls sideways, as on the reference site. */}
      <div className="lg:min-w-300">
        <WelcomeBar welcome={home.welcome} />
        <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-3">
          <CategorySidebar groups={groups} text={home.categoryList} browseLabel={siteData.menus.categories.browse} />
          <HeroSlider slides={home.heroSlides} />
          <HeroAds ads={home.heroAds} />
        </div>
        <TrustStrip items={home.trustStrip} />
        <PromoStrip promotion={home.promotion} />
        <FlashSale flashSale={flashSale} />
        <RecommendedFeed products={firstPage.products} text={home.feed} />
      </div>
      <SideToolbar />
    </>
  );
}
