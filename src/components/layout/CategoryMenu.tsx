// coding-standard: maintained
import { Menu } from "lucide-react";
import { NavMenu } from "@/components/common";
import { getCategoryLinks } from "@/services/homepage";

export default async function CategoryMenu() {
  return (
    <NavMenu
      label="All categories"
      icon={<Menu aria-hidden="true" className="size-4" />}
      items={await getCategoryLinks()}
    />
  );
}
