// coding-standard: maintained
import "server-only";
import homepage from "@/data/homepage.json";
import { searchHref } from "@/lib/searchHref";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import { getProductSlugs, getResultProduct } from "@/services/products";
import type { CategoryGroup, HomepageData } from "@/types/homepage";
import type { ResultProduct } from "@/types/product";

/** Sub-categories of each category in the popular group. */
const POPULAR_PER_CATEGORY = 2;

/** Products of each flash sale column: two pages of its card. */
const FLASH_SALE_PRODUCTS = 10;

/** Home page content. Placeholder until the API exists. */
export async function getHomepage(): Promise<HomepageData> {
  return homepage as HomepageData;
}

/** The number in a shown figure such as "1,240 sold". */
const soldCount = (product: ResultProduct) => Number(product?.sold?.replace(/\D/g, "") ?? 0);

const flashSaleOrder = {
  sold: (first, second) => soldCount(second) - soldCount(first),
  new: (first, second) => second?.listedOn?.localeCompare(first?.listedOn),
  rating: (first, second) => (second?.rating ?? 0) - (first?.rating ?? 0),
} satisfies Record<
  HomepageData["flashSale"]["columns"][number]["sort"],
  (first: ResultProduct, second: ResultProduct) => number
>;

/** Deals and product columns of the flash sale, only what is in stock. Placeholder until the API exists. */
export async function getFlashSale() {
  const [home, slugs] = await Promise.all([getHomepage(), getProductSlugs()]);
  const { title, deals, columns } = sanitize(home?.flashSale);
  const products = (await Promise.all(sanitize(slugs, "array").map(getResultProduct))).filter(
    (product): product is ResultProduct => Boolean(product?.inStock),
  );

  return {
    title,
    deals: sanitize(deals, "array").flatMap(({ slug, sold, total }) => {
      const product = products.find((item) => item?.slug === slug);
      return product ? [{ product, sold, total }] : [];
    }),
    columns: sanitize(columns, "array").map((column) => ({
      title: column?.title,
      products: products.toSorted(flashSaleOrder[column?.sort]).slice(0, FLASH_SALE_PRODUCTS),
    })),
  };
}

export type FlashSaleData = Awaited<ReturnType<typeof getFlashSale>>;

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
