// coding-standard: maintained
import { siteData } from "@/lib/site";
import { getCategoryGroups } from "@/services/homepage";
import CategoryBrowser from "./CategoryBrowser";

/** All categories: popular sub-categories first, then every category with its sub-categories. */
export default async function CategoryPanel() {
  return <CategoryBrowser groups={await getCategoryGroups()} browseLabel={siteData.menus.categories.browse} />;
}
