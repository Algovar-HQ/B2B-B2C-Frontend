// coding-standard: maintained
import { Title } from "@/components/ui";
import type { FeaturedCategoryTab } from "@/services/homepage";
import CompactProductCard from "./CompactProductCard";
import FeaturedCategorySlider from "./FeaturedCategorySlider";

export type FeaturedCategoriesProps = {
  tabs: FeaturedCategoryTab[];
};

const PRODUCTS_PER_SLIDE = 12;

function chunk<T>(items: T[], size: number): T[][] {
  const groups: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

/** Category-filtered, slideable 2-row product showcase on the homepage. */
export default function FeaturedCategories({ tabs }: FeaturedCategoriesProps) {
  const slideTabs = tabs
    .filter((tab) => tab.products.length > 0)
    .map((tab) => ({
      label: tab.label,
      slides: chunk(tab.products, PRODUCTS_PER_SLIDE).map((group, slideIndex) => (
        <div
          key={`${tab.label}-${slideIndex}`}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          {group.map((product) => (
            <CompactProductCard key={product.id} product={product} />
          ))}
        </div>
      )),
    }));

  if (slideTabs.length === 0) return null;

  return (
    <section aria-labelledby="featured-categories-title" className="mt-8">
      <Title level={2} id="featured-categories-title" className="sr-only">
        Featured categories
      </Title>
      <FeaturedCategorySlider tabs={slideTabs} />
    </section>
  );
}
