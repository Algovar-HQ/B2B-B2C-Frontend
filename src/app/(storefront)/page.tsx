// coding-standard: maintained
import {
  BenefitsStrip,
  CategoryStrip,
  FrequentlySearched,
  PromoBanner,
} from "@/features/home";
import { ProductGrid } from "@/components/product";
import { Title } from "@/components/ui";
import { env } from "@/lib/env";
import { getHomepage } from "@/services/homepage";

export default async function Home() {
  const { benefits, categories, trending, promotion, featured } = await getHomepage();

  return (
    <div className="space-y-8">
      <Title level={1} className="sr-only">{env.NEXT_PUBLIC_APP_NAME}</Title>
      <BenefitsStrip items={benefits} />
      <div className="grid gap-3 lg:grid-cols-[var(--layout-sidebar-width)_2fr_1fr]">
        <CategoryStrip items={categories} />
        <FrequentlySearched items={trending} />
        <PromoBanner promotion={promotion} />
      </div>
      <ProductGrid {...featured} />
    </div>
  );
}
