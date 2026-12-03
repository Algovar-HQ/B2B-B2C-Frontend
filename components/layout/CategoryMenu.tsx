// coding-standard: maintained
import { NavMenu } from "@/components/common";
import { getHomepage } from "@/lib/data/homepage";
import { searchHref } from "@/lib/searchHref";

export default async function CategoryMenu() {
  const { categories } = await getHomepage();

  return (
    <NavMenu
      label="All categories"
      items={[
        ...categories.map(({ name, image }) => ({
          label: name,
          href: searchHref({ category: name }),
          image,
        })),
        { label: "View all products", href: "/search" },
      ]}
    />
  );
}
