// coding-standard: maintained
import "server-only";
import homepage from "@/data/homepage.json";
import { searchHref } from "@/lib/searchHref";
import { siteData } from "@/lib/site";
import type { CategoryGroup, HomepageData } from "@/types/homepage";

/** Sub-categories of each category in the popular group. */
const POPULAR_PER_CATEGORY = 2;

/** Home page content. Placeholder until the API exists. */
export async function getHomepage(): Promise<HomepageData> {
  return homepage as HomepageData;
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
