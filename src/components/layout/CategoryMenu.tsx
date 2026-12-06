// coding-standard: maintained
import { Menu } from "lucide-react";
import { NavMenu } from "@/components/common";
import { getCategoryLinks } from "@/services/homepage";

export default async function CategoryMenu() {
  return (
    <NavMenu
      wide
      label="All categories"
      icon={<Menu aria-hidden="true" className="size-3.5" />}
      items={await getCategoryLinks()}
    />
  );
}
