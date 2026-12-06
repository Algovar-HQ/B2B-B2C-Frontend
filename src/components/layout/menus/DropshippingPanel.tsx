// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/common";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { getMarkets } from "@/services/markets";
import { searchProducts } from "@/services/products";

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
      <Carousel className="min-w-0 flex-1 rounded-menu-media bg-(image:--surface-landing)">
        {slides.map((slide) => (
          <div key={slide.title} className="relative flex h-full flex-col justify-center gap-3 p-5">
            <Image src={slide.image} alt="" fill sizes="480px" className="object-contain object-right p-6 pl-48" />
            <Title level={1} as="p" className="relative max-w-56 leading-8.5 font-bold">
              <span className="text-tab">{slide.title}</span>
            </Title>
            <Paragraph className="relative max-w-56 text-base leading-5.5">{slide.text}</Paragraph>
            <Link
              href={slide.cta.href}
              className="relative inline-flex min-h-9 items-center self-start rounded-full bg-menu-sell-action px-5 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
            >
              {slide.cta.label}
            </Link>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
