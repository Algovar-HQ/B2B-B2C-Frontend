// coding-standard: maintained
import {
  BenefitsStrip,
  CategoryStrip,
  FrequentlySearched,
  PromoBanner,
} from "@/components/home";
import { ProductGrid } from "@/components/product";
import { getHomepage } from "@/lib/data/homepage";

export default async function Home() {
  const { benefits, categories, trending, promotion, featured } = await getHomepage();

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
