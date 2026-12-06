// coding-standard: maintained
import { ChevronRight, LayoutGrid, Radio } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { getHomepage } from "@/services/homepage";
import { getSuppliers } from "@/services/suppliers";
import type { ManufacturersData } from "@/types/manufacturers";
import type { ProductDetail } from "@/types/product";
import type { Supplier } from "@/types/supplier";
import GuestCard from "./GuestCard";
import HubCard from "./HubCard";
import HubTiles, { type HubTile } from "./HubTiles";

const CATEGORIES_SHOWN = 6;
const RANKED = 4;
const LIVE_SHOWN = 2;

const soldCount = (sold?: string) => Number(sold?.replace(/\D/g, "") ?? 0);
const listHref = (category = "") => `/manufacturers${category ? `?category=${encodeURIComponent(category)}` : ""}#suppliers`;

/** The row below the greeting: categories, samples and live sessions, the best rated manufacturers, the visitor. */
export default async function ManufacturersHub({ text }: { text: ManufacturersData }) {
  const [{ categories }, suppliers] = await Promise.all([getHomepage(), getSuppliers()]);
  const products = suppliers.flatMap((supplier) => supplier.products);
  const trending = [...products].sort((first, second) => soldCount(second.sold) - soldCount(first.sold))[0];
  const newest = [...products].sort((first, second) => second.listedOn.localeCompare(first.listedOn))[0];
  const tile = (label: string, href: string, { image, imageAlt }: ProductDetail): HubTile => ({ label, href, image, imageAlt });
  /** A supplier's tile shows its first product; one without products is left out. */
  const supplierTile = (supplier: Supplier, label: string) =>
    supplier.products[0] ? [tile(label, `/suppliers/${supplier.slug}`, supplier.products[0])] : [];

  const sampleTiles = [
    ...(trending ? [tile(text.samples.trending, `/products/${trending.slug}`, trending)] : []),
    ...(newest ? [tile(text.samples.newest, `/products/${newest.slug}`, newest)] : []),
  ];
  const liveTiles = suppliers
    .filter((supplier) => supplier.live)
    .slice(0, LIVE_SHOWN)
    .flatMap(({ slug, logo, factoryImages: [picture] }): HubTile[] =>
      picture ? [{ label: text.live.label, href: `/suppliers/${slug}`, image: picture.src, imageAlt: picture.alt, avatar: logo }] : [],
    );
  const rankingTiles = suppliers
    .filter((supplier) => supplier.type === "Manufacturer" && supplier.reviews.length)
    .sort((first, second) => Number(averageRating(second.reviews)) - Number(averageRating(first.reviews)))
    .slice(0, RANKED)
    .flatMap((supplier) => supplierTile(supplier, `${text.ranking.label} ${supplier.products[0]?.category}`));

  return (
    // Each card keeps the row height of the reference site, 400px, and hides what does not fit.
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[25rem] lg:*:min-h-0 lg:*:overflow-hidden">
      <HubCard title={text.categories.title}>
        <ul className="mt-3">
          {[...categories.slice(0, CATEGORIES_SHOWN), { name: text.categories.all, image: "" }].map(({ name, image }) => (
            <li key={name}>
              <Link
                href={listHref(image ? name : "")}
                className="flex h-12 items-center gap-3 text-sm hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
                  {image ? (
                    <Image src={image} alt="" fill sizes="40px" className="object-contain p-1.5" />
                  ) : (
                    <LayoutGrid aria-hidden="true" className="size-5" />
                  )}
                </span>
                <span className="flex-1 truncate">{name}</span>
                <ChevronRight aria-hidden="true" className="size-5 text-subtle" />
              </Link>
            </li>
          ))}
        </ul>
      </HubCard>

      <div className="flex flex-col gap-4">
        <HubCard title={text.samples.title}>
          <HubTiles tiles={sampleTiles} />
        </HubCard>
        <HubCard
          title={
            <>
              <span aria-hidden="true" className="flex size-5 items-center justify-center rounded-full bg-primary">
                <Radio className="size-3.5 text-primary-foreground" />
              </span>
              {text.live.title}
            </>
          }
        >
          <HubTiles tiles={liveTiles} badge={text.live.badge} />
        </HubCard>
      </div>

      <HubCard id="top-ranking" title={text.ranking.title}>
        <HubTiles square tiles={rankingTiles} />
        <Badge variant="outline" className="mt-2">Sample data</Badge>
      </HubCard>

      <GuestCard guest={text.guest} quote={text.quote} />
    </div>
  );
}
