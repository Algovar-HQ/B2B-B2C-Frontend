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
      <div className="grid gap-3 lg:grid-cols-[var(--ds-layout-sidebar-width)_2fr_1fr]">
        <CategoryStrip items={categories} />
        <FrequentlySearched items={trending} />
        <PromoBanner promotion={promotion} />
      </div>
      <ProductGrid {...featured} />
    </div>
  );
}
