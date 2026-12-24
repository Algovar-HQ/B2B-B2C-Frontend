// coding-standard: maintained
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CountryFlag from "@/components/common/CountryFlag";
import { Paragraph, Text } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { searchHref } from "@/lib/searchHref";
import { cn, sanitize } from "@/lib/utils";
import type { IndustryHub, WorldwideData } from "@/types/worldwide";
import SectionTitle from "./SectionTitle";
import WorldwideSlider from "./WorldwideSlider";

/** The cards take these colors in turn, as `--hub`. */
const colors = [
  "[--hub:var(--color-hub-1)]",
  "[--hub:var(--color-hub-2)]",
  "[--hub:var(--color-hub-3)]",
  "[--hub:var(--color-hub-4)]",
  "[--hub:var(--color-hub-5)]",
];
const PRODUCTS_SHOWN = 3;

/**
 * Colored cards of a category from one country, in a row that scrolls above a thin bar: a header that opens the hub,
 * then three tiles: up to three products and, in the places left, one Explore now tile.
 */
export default function IndustryHubs({ hubs, text }: { hubs?: IndustryHub[]; text?: WorldwideData["hubs"] }) {
  return (
    <section aria-labelledby="hubs-title" className="mt-7">
      <SectionTitle id="hubs-title">{text?.title}</SectionTitle>
      <WorldwideSlider label={text?.title ?? "Industry hubs"} className="mt-8">
        {sanitize(hubs, "array").map((hub, index) => {
          const products = sanitize(hub?.products, "array");
          const shown = products.slice(0, PRODUCTS_SHOWN);
          const href = searchHref({ tab: "worldwide", country: [hub?.country], category: hub?.category });
          return (
            <li
              key={`${hub?.country}-${hub?.category}`}
              className={`flex w-[min(29.5rem,85vw)] shrink-0 snap-start flex-col rounded-xl bg-(--hub) p-4 text-primary-foreground ${colors[index % colors.length]}`}
            >
              <Link
                href={href}
                className="group flex items-start justify-between gap-3 rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
              >
                <span className="min-w-0">
                  <Text className="line-clamp-2 text-xl leading-7 font-semibold">
                    {hub?.category} {text?.from} {countryName(hub?.country)}
                  </Text>
                  <Text className="mt-1 flex items-center gap-2 text-sm leading-4.5 text-primary-foreground/90">
                    <CountryFlag code={hub?.country} className="h-4 w-6 rounded-xs" />
                    {products.length} {products.length === 1 ? "product" : "products"}
                  </Text>
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 transition-colors duration-fast group-hover:bg-primary-foreground/30">
                  <ArrowRight aria-hidden="true" className="size-5" />
                </span>
              </Link>
              <ul className="mt-4 grid flex-1 grid-cols-3 gap-2">
                {shown.map((product) => (
                  <li key={product?.slug} className="flex min-w-0 overflow-hidden rounded-xl bg-surface text-foreground">
                    <Link
                      href={`/products/${product?.slug}`}
                      className="group w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      <span className="block overflow-hidden bg-media">
                        <Image
                          src={product?.image}
                          alt={product?.imageAlt}
                          width={141}
                          height={141}
                          className="aspect-square w-full object-cover transition-transform duration-base group-hover:scale-105"
                        />
                      </span>
                      <Paragraph className="line-clamp-2 px-2 py-1.5 text-sm leading-5 font-bold">{product?.price}</Paragraph>
                    </Link>
                  </li>
                ))}
                {shown.length < PRODUCTS_SHOWN && (
                  <li className={cn("flex", shown.length === 1 && "col-span-2")}>
                    <Link
                      href={href}
                      className="group flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary-foreground/40 bg-primary-foreground/10 p-2 text-center transition-colors duration-fast hover:bg-primary-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
                    >
                      <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground text-(--hub) transition-transform duration-fast group-hover:translate-x-0.5">
                        <ArrowRight aria-hidden="true" className="size-5" />
                      </span>
                      <Text className="text-sm leading-4.5 font-semibold">{text?.explore}</Text>
                    </Link>
                  </li>
                )}
              </ul>
            </li>
          );
        })}
      </WorldwideSlider>
    </section>
  );
}
