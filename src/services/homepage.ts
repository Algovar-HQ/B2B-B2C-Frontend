// coding-standard: maintained
import "server-only";
import homepage from "@/data/homepage.json";
import { searchHref } from "@/lib/searchHref";
import type { HomepageData } from "@/types/homepage";

/** Home page content. Placeholder until the API exists. */
export async function getHomepage(): Promise<HomepageData> {
  return homepage;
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
