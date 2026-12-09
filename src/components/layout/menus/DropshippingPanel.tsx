// coding-standard: maintained
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/common";
import CountryFlag from "@/components/common/CountryFlag";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { getMarkets } from "@/services/markets";
import { searchProducts } from "@/services/products";

/** Flags shown in the pill after the number of countries. */
const SHOWN_FLAGS = 4;

/**
 * Dropshipping, as on the reference site: figures counted from the (sample) catalog, the actions with a note and its
 * link, and a 480 × 300 banner of slides on the right.
 */
export default async function DropshippingPanel() {
  const { title, highlight, subtitle, stats, primary, secondary, note, noteLink, slides } = siteData.menus.dropshipping;
  const [all, inStock, markets] = await Promise.all([
    searchProducts(productSearchSchema.parse({})),
    searchProducts(productSearchSchema.parse({ inStock: "on" })),
    getMarkets(),
  ]);
  const countries = sanitize(markets, "array");
  const figures = [
    { value: all.total, label: stats.products },
    { value: inStock.total, label: stats.inStock },
    { value: countries.length, label: stats.countries, flags: countries.slice(0, SHOWN_FLAGS) },
  ];

  return (
    <div className="flex h-75 gap-8">
      <div className="flex min-w-172 flex-1 flex-col gap-8">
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
            {figures.map(({ value, label, flags }) => (
              <div
                key={label}
                className="flex h-25 flex-col-reverse justify-center gap-1 rounded-popup border border-menu-deal-border bg-menu-deal px-5"
              >
                <Text as="dt" size="sm" strong>{label}</Text>
                <Text as="dd" className="flex items-center gap-1.5 text-tab leading-9.5 font-bold">
                  <span className="text-menu-deal-accent">{value}</span>
                  {flags && (
                    <span className="flex h-5 items-center gap-0.5 rounded-full bg-surface px-1">
                      {flags.map((market) => (
                        <CountryFlag
                          key={market?.country}
                          code={market?.country}
                          preserveAspectRatio="xMidYMid slice"
                          className="size-3.5 rounded-full"
                        />
                      ))}
                    </span>
                  )}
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
          <Paragraph size="xs" className="ml-2 min-w-0 flex-1 leading-4">
            {note}{" "}
            <Link
              href={noteLink.href}
              className="ml-1 inline-block font-semibold underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {noteLink.label}
            </Link>
          </Paragraph>
        </div>
      </div>
      <Carousel menu className="h-75 w-120 flex-none rounded-menu-media bg-(image:--surface-landing)">
        {slides.map((slide) => (
          <div key={slide.title} className="relative flex h-full flex-col justify-center pl-7.5">
            <Image src={slide.image} alt="" fill sizes="480px" className="object-contain object-right p-6 pl-56" />
            <Text className="relative text-xs leading-4 font-bold tracking-widest text-cta uppercase">
              {slide.eyebrow}
            </Text>
            <Title level={1} as="p" className="relative mt-4 max-w-56 leading-8 font-extrabold tracking-tight">
              <span className="text-tab">{slide.title}</span>
            </Title>
            <Button asChild variant="cta" size="md" className="relative mt-5 min-h-9 self-start rounded-surface px-5">
              <Link href={slide.cta.href}>
                {slide.cta.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
