// coding-standard: maintained
import { Menu } from "lucide-react";
import { Sheet } from "@/components/common";
import { Paragraph } from "@/components/ui";
import { getCategoryLinks } from "@/services/homepage";
import { navigation } from "@/lib/navigation";
import { siteData } from "@/lib/site";
import Destination from "./Destination";
import HeaderLinks from "./HeaderLinks";
import MobileAccountLinks from "./MobileAccountLinks";
import ThemeToggle from "./ThemeToggle";

/** Everything the header shows on large screens but has no room for on small ones. */
export default async function MobileMenu() {
  const groups = [
    { title: "Account", links: <MobileAccountLinks /> },
    {
      title: "Categories",
      links: <HeaderLinks label="Categories" items={await getCategoryLinks()} />,
    },
    {
      title: "Marketplace",
      links: (
        <HeaderLinks
          label="Marketplace"
          items={[...navigation, ...siteData.primaryLinks, ...siteData.secondaryLinks]}
        />
      ),
    },
  ];

  return (
    <Sheet triggerLabel="Menu" triggerIcon={<Menu aria-hidden="true" className="size-6" />} title="Menu">
      <div className="flex flex-col gap-6 text-foreground">
        {groups.map(({ title, links }) => (
          <div key={title}>
            <Paragraph size="xs" tone="muted" strong>{title}</Paragraph>
            {links}
          </div>
        ))}
        <div className="text-sm">
          <Destination />
          <Paragraph tone="muted" className="mb-4">{siteData.language}</Paragraph>
          <ThemeToggle />
        </div>
      </div>
    </Sheet>
  );
}
