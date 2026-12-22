// coding-standard: maintained
import "server-only";
import homepage from "@/data/homepage.json";
import { searchHref } from "@/lib/searchHref";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { getResultProduct, searchProducts } from "@/services/products";
import type { CategoryGroup, HomepageData, MarketplaceCtaData } from "@/types/homepage";

/** Sub-categories of each category in the popular group. */
const POPULAR_PER_CATEGORY = 2;

/** Category columns that fit beside the deals of the flash sale. */
const FLASH_SALE_COLUMNS = 3;

/** Home page content. Placeholder until the API exists. */
export async function getHomepage(): Promise<HomepageData> {
  return homepage as HomepageData;
}

/** Static calls to action, guarded before the section reads them. */
export async function getMarketplaceCta(): Promise<MarketplaceCtaData> {
  const { cta } = await getHomepage();
  return {
    label: cta?.label,
    title: cta?.title,
    cards: sanitize(cta?.cards, "array"),
  };
}

/** Deals and the product columns of the flash sale, one column a category. Placeholder until the API exists. */
export async function getFlashSale() {
  const { title, deals, categories } = sanitize((await getHomepage())?.flashSale);
  const [dealProducts, columns] = await Promise.all([
    Promise.all(sanitize(deals, "array").map(async (deal) => ({ ...deal, product: await getResultProduct(deal?.slug) }))),
    Promise.all(
      sanitize(categories, "array").map(async (category) => ({
        category,
        products: (await searchProducts(productSearchSchema.parse({ category, inStock: "on" })))?.products,
      })),
    ),
  ]);

  return {
    title,
    deals: dealProducts.filter(({ product }) => product?.inStock),
    columns: columns.filter(({ products }) => sanitize(products, "array").length > 0).slice(0, FLASH_SALE_COLUMNS),
  };
}

export type FlashSaleData = Awaited<ReturnType<typeof getFlashSale>>;

const FEATURED_GROUPS = [
  { label: "Apparel & Bags", categories: ["Shirts", "Backpacks", "Apparel", "Bags", "Jackets"] },
  { label: "Watches & Tech", categories: ["Watches", "Electronics", "Lighting"] },
] as const;

/** Product tabs for the homepage featured-categories slider. */
export async function getFeaturedCategoryTabs() {
  const [page1, page2, page3, ...groupResults] = await Promise.all([
    searchProducts(productSearchSchema.parse({ page: 1 })),
    searchProducts(productSearchSchema.parse({ page: 2 })),
    searchProducts(productSearchSchema.parse({ page: 3 })),
    ...FEATURED_GROUPS.map((group) =>
      Promise.all(
        group.categories.map((category) =>
          searchProducts(productSearchSchema.parse({ category })),
        ),
      ),
    ),
  ]);

  return [
    {
      label: "Featured",
      href: "/search",
      products: [...page1.products, ...page2.products, ...page3.products].slice(0, 24),
    },
    ...FEATURED_GROUPS.map((group, index) => ({
      label: group.label,
      href: searchHref({ category: group.categories[0] }),
      products: (groupResults[index] ?? []).flatMap((result) => result.products).slice(0, 24),
    })),
  ];
}

export type FeaturedCategoryTab = Awaited<ReturnType<typeof getFeaturedCategoryTabs>>[number];

/** Initial 8 rows (40 products in the 5-column grid) for the homepage recommended feed. */
export async function getRecommendedFeedProducts() {
  const pages = await Promise.all(
    [1, 2, 3, 4].map((page) => searchProducts(productSearchSchema.parse({ page }))),
  );
  return pages.flatMap((result) => result.products);
}

/** Links of the category menu. */
export async function getCategoryLinks() {
  const { categories } = await getHomepage();
  return [
    ...categories.map(({ name, image, subcategories }) => ({
      label: name,
      href: searchHref({ category: name }),
      image,
      subcategories: subcategories.map((subcategory) => ({
        label: subcategory.name,
        href: searchHref({ category: name, q: subcategory.name }),
        image: subcategory.image,
      })),
    })),
    { label: "View all products", href: "/search" },
  ];
}

/** Groups of the category browser: popular sub-categories first, then every category with its sub-categories. */
export async function getCategoryGroups(): Promise<CategoryGroup[]> {
  const categories = (await getCategoryLinks()).filter(
    (category): category is Extract<typeof category, { subcategories: unknown }> => "subcategories" in category,
  );

  return [
    {
      label: siteData.menus.categories.title,
      tiles: categories.flatMap(({ subcategories }) => subcategories.slice(0, POPULAR_PER_CATEGORY)),
    },
    ...categories.map(({ label, href, image, subcategories }) => ({ label, href, image, tiles: subcategories })),
  ];
}
