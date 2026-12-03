// coding-standard: maintained
import { Menu } from "lucide-react";
import { Sheet } from "@/components/common";
import { getCategoryLinks } from "@/services/homepage";
import { navigation } from "@/lib/navigation";
import { siteData } from "@/lib/site";
import Destination from "./Destination";
import HeaderLinks from "./HeaderLinks";
import ThemeToggle from "./ThemeToggle";

/** Everything the header shows on large screens but has no room for on small ones. */
export default async function MobileMenu() {
  const groups = [
    { title: "Account", items: [siteData.signIn, ...siteData.accountLinks] },
    { title: "Categories", items: await getCategoryLinks() },
    {
      title: "Marketplace",
      items: [...navigation, ...siteData.primaryLinks, ...siteData.secondaryLinks],
    },
  ];

  return (
    <Sheet triggerLabel="Menu" triggerIcon={<Menu aria-hidden="true" className="size-6" />} title="Menu">
      <div className="flex flex-col gap-6 text-foreground">
        {groups.map(({ title, items }) => (
          <div key={title}>
            <p className="text-xs font-medium text-muted-foreground">{title}</p>
            <HeaderLinks vertical label={title} items={items} />
          </div>
        ))}
        <div className="text-sm">
          <Destination />
          <p className="mb-4 text-muted-foreground">{siteData.language}</p>
          <ThemeToggle />
        </div>
      </div>
    </Sheet>
  );
}
