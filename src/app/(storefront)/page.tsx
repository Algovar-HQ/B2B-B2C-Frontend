import {
  BenefitsStrip,
  CategoryStrip,
  FrequentlySearched,
  HomeSearchHero,
  ProductGrid,
  PromoBanner,
} from "@/features/home";
import { getHomepageData } from "@/services/homepage";

export default function HomePage() {
  const { shell, benefits, categories, trending, promotion, featured } =
    getHomepageData();

  return (
    <>
      <HomeSearchHero tabs={shell.tabs} search={shell.search} />
      <div className="mx-auto w-full max-w-page space-y-8 px-4 py-6 sm:px-6">
        <BenefitsStrip items={benefits} />
        <FrequentlySearched items={trending} />
        <CategoryStrip items={categories} />
        <PromoBanner promotion={promotion} />
        <ProductGrid {...featured} />
      </div>
    </>
  );
}
