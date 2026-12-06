// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import CountryFlag from "@/components/common/CountryFlag";
import { Paragraph, Text } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { searchHref } from "@/lib/searchHref";
import { sanitize } from "@/lib/utils";
import type { IndustryHub, WorldwideData } from "@/types/worldwide";
import SectionTitle from "./SectionTitle";

/** The cards take these colors in turn, as `--hub`. */
const colors = [
  "[--hub:var(--color-hub-1)]",
  "[--hub:var(--color-hub-2)]",
  "[--hub:var(--color-hub-3)]",
  "[--hub:var(--color-hub-4)]",
  "[--hub:var(--color-hub-5)]",
];
const PRODUCTS_SHOWN = 3;

/** Colored cards of a category from one country with up to three products, in a row that scrolls above a thin bar. */
export default function IndustryHubs({ hubs, text }: { hubs?: IndustryHub[]; text?: WorldwideData["hubs"] }) {
  return (
    <section aria-labelledby="hubs-title" className="mt-7 lg:pl-10">
      <SectionTitle id="hubs-title">{text?.title}</SectionTitle>
      <ul className="mt-8 flex gap-3 overflow-x-auto pb-8 scrollbar-line">
        {sanitize(hubs, "array").map((hub, index) => {
          const products = sanitize(hub?.products, "array");
          const [first] = products;
          return (
            <li
              key={`${hub?.country}-${hub?.category}`}
              className={`w-[min(29.5rem,85vw)] shrink-0 overflow-hidden rounded-xl bg-(--hub) text-primary-foreground ${colors[index % colors.length]}`}
            >
              <Link
                href={searchHref({ tab: "worldwide", country: [hub?.country], category: hub?.category })}
                className="relative block h-40 px-4 pt-7 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                {/* The picture fades into the card color to the left and to the bottom, as on the reference site. */}
                {first?.image && (
                  <Image src={first.image} alt="" width={472} height={160} className="absolute inset-0 size-full object-contain object-right" />
                )}
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-(--hub) via-(--hub)/50 to-transparent" />
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-(--hub)" />
                <span className="relative flex items-start justify-between gap-3">
                  <Text className="line-clamp-2 text-2xl leading-8 font-semibold">
                    {hub?.category} {text?.from} {countryName(hub?.country)}
                  </Text>
                  <Text className="flex h-9 shrink-0 items-center rounded-full bg-media-foreground/10 px-3 text-sm leading-4.5 font-semibold">
                    {text?.explore}
                  </Text>
                </span>
                <Text className="relative mt-3 flex items-center gap-2 text-sm leading-4.5 text-primary-foreground/95">
                  <CountryFlag code={hub?.country} className="h-4 w-6 rounded-xs" />
                  {products.length} {products.length === 1 ? "product" : "products"}
                </Text>
              </Link>
              <ul className="flex gap-2 px-4 pb-4">
                {products.slice(0, PRODUCTS_SHOWN).map((product) => (
                  <li key={product?.slug} className="max-w-35.25 min-w-0 flex-1 overflow-hidden rounded-xl bg-surface text-foreground">
                    <Link
                      href={`/products/${product?.slug}`}
                      className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      <Image src={product?.image} alt={product?.imageAlt} width={141} height={141} className="aspect-square w-full bg-media object-cover" />
                      <Paragraph className="truncate px-2 pt-1.5 pb-2 text-xl leading-6.5 font-bold">{product?.price}</Paragraph>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
