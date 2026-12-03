// coding-standard: maintained
import { NavMenu } from "@/components/common";
import { getCategoryLinks } from "@/lib/data/homepage";

export default async function CategoryMenu() {
  return <NavMenu label="All categories" items={await getCategoryLinks()} />;
}
