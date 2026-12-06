// coding-standard: maintained
import { siteData } from "@/lib/site";
import { getCategoryLinks } from "@/services/homepage";
import CategoryBrowser, { type CategoryGroup } from "./CategoryBrowser";

/** Sub-categories of each category in the popular group. */
const POPULAR_PER_CATEGORY = 2;

/** All categories: popular sub-categories first, then every category with its sub-categories. */
export default async function CategoryPanel() {
  const { title, browse } = siteData.menus.categories;
  const categories = (await getCategoryLinks()).filter(
    (category): category is Extract<typeof category, { subcategories: unknown }> => "subcategories" in category,
  );

  const groups: CategoryGroup[] = [
    {
      label: title,
      tiles: categories.flatMap(({ subcategories }) => subcategories.slice(0, POPULAR_PER_CATEGORY)),
    },
    ...categories.map(({ label, href, image, subcategories }) => ({ label, href, image, tiles: subcategories })),
  ];

  return <CategoryBrowser groups={groups} browseLabel={browse} />;
}
