// coding-standard: maintained
import Link from "next/link";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { getMarkets } from "@/services/markets";
import { searchProducts } from "@/services/products";
import PromoCarousel from "./PromoCarousel";

/** Dropshipping: figures counted from the (sample) catalog, the actions, and a banner of slides on the right. */
export default async function DropshippingPanel() {
  const { title, highlight, subtitle, stats, primary, secondary, note, slides } = siteData.menus.dropshipping;
  const [all, inStock, markets] = await Promise.all([
    searchProducts(productSearchSchema.parse({})),
    searchProducts(productSearchSchema.parse({ inStock: "on" })),
    getMarkets(),
  ]);
  const figures = [
    { value: all.total, label: stats.products },
    { value: inStock.total, label: stats.inStock },
    { value: markets.length, label: stats.countries },
  ];

  return (
    <div className="flex h-75 gap-8">
      <div className="flex w-172 shrink-0 flex-col gap-8">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            {/* `text-tab` sits on its own span: `cn` would drop it next to a text color. */}
            <Title level={1} as="p" className="leading-9.5 font-bold">
              <span className="text-tab">
                {title} <span className="text-menu-deal-highlight">{highlight}</span>
              </span>
            </Title>
            <Paragraph tone="muted" strong>{subtitle}</Paragraph>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {figures.map(({ value, label }) => (
              <div
                key={label}
                className="flex h-25 flex-col-reverse justify-center gap-1 rounded-popup border border-menu-deal-border bg-menu-deal px-5"
              >
                <Text as="dt" size="sm" strong>{label}</Text>
                <Text as="dd" className="text-tab leading-9.5 font-bold">
                  <span className="text-menu-deal-accent">{value}</span>
                </Text>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex items-center gap-2.5">
          <Button asChild variant="cta" size="md" className="min-h-10 bg-menu-deal-accent px-4 hover:bg-menu-deal-highlight">
            <Link href={primary.href}>{primary.label}</Link>
          </Button>
          <Button asChild variant="outline" size="md" className="min-h-10 rounded-full border-foreground px-4">
            <Link href={secondary.href}>{secondary.label}</Link>
          </Button>
          <Paragraph size="xs" className="ml-2">{note}</Paragraph>
        </div>
      </div>
      <PromoCarousel slides={slides} />
    </div>
  );
}
