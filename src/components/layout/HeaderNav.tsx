// coding-standard: maintained
import { Menu } from "lucide-react";
import { MegaMenu, type MegaMenuItem } from "@/components/common";
import { navigation } from "@/lib/navigation";
import { siteData } from "@/lib/site";
import AboutPanel from "./menus/AboutPanel";
import CategoryPanel from "./menus/CategoryPanel";
import DropshippingPanel from "./menus/DropshippingPanel";
import HelpPanel from "./menus/HelpPanel";
import ManufacturersPanel from "./menus/ManufacturersPanel";
import SellPanel from "./menus/SellPanel";

/** Panels by the `menu` key of a link in `site.json`. */
const panels = {
  manufacturers: <ManufacturersPanel />,
  dropshipping: <DropshippingPanel />,
  about: <AboutPanel />,
  help: <HelpPanel />,
  sell: <SellPanel />,
};

function withPanel(link: { label: string; href?: string; menu?: string }): MegaMenuItem {
  return { label: link.label, href: link.href, panel: link.menu && panels[link.menu as keyof typeof panels] };
}

/** Second row of the header on large screens: every entry with a panel opens it on hover. */
export default function HeaderNav() {
  return (
    <MegaMenu
      label="Marketplace"
      items={[
        {
          label: "All categories",
          icon: <Menu aria-hidden="true" className="size-3.5" />,
          panel: <CategoryPanel />,
          compact: true,
        },
        ...siteData.primaryLinks.map(withPanel),
      ]}
      endItems={[...navigation, ...siteData.secondaryLinks].map(withPanel)}
    />
  );
}
