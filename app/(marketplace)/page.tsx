import {
  BenefitsStrip,
  CategoryStrip,
  FrequentlySearched,
  PromoBanner,
} from "@/components/home";
import { ProductGrid } from "@/components/product";
import { homepageData } from "@/lib/homepage";

export default function Home() {
  const { benefits, categories, trending, promotion, featured } = homepageData;

  return (
    <div className="space-y-8">
      <BenefitsStrip items={benefits} />
      <FrequentlySearched items={trending} />
      <CategoryStrip items={categories} />
      <PromoBanner promotion={promotion} />
      <ProductGrid {...featured} />
    </div>
  );
}
