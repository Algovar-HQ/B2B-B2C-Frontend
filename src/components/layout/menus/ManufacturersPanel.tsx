// coding-standard: maintained
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Text, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { getCategoryLinks } from "@/services/homepage";
import { getMarkets } from "@/services/markets";
import { getSuppliers } from "@/services/suppliers";

/** Manufacturers: figures counted from the (sample) data, three pictures that lead to sourcing pages, more links on the right. */
export default async function ManufacturersPanel() {
  const { title, stats, explore, cards, moreTitle, more } = siteData.menus.manufacturers;
  const [suppliers, categories, markets] = await Promise.all([getSuppliers(), getCategoryLinks(), getMarkets()]);
  const figures = [
    { value: suppliers.length, label: stats.manufacturers },
    { value: categories.filter((category) => "image" in category).length, label: stats.categories },
    { value: markets.length, label: stats.countries },
  ];

  return (
    <div className="flex h-75 gap-5">
      <div className="flex min-w-0 flex-1 overflow-hidden rounded-popup">
        <div className="flex w-72 shrink-0 flex-col bg-menu-info p-6 text-menu-info-foreground">
          <Title level={1} as="p" className="max-w-56 leading-8 font-bold text-menu-info-foreground">{title}</Title>
          <dl className="mt-5 flex items-start gap-6">
            {figures.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <Text as="dt" size="xs" className="leading-4">{label}</Text>
                <Text as="dd" className="text-2xl leading-7 font-bold">{value}+</Text>
              </div>
            ))}
          </dl>
          <Link
            href={explore.href}
            className="mt-6 inline-flex min-h-10 items-center gap-2 self-start rounded-full bg-surface px-5 text-sm font-semibold text-menu-info-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            {explore.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {cards.map(({ label, href, image }) => (
          <Link
            key={href}
            href={href}
            className="group relative flex min-w-0 flex-1 items-end overflow-hidden bg-linear-to-b from-menu-info to-menu-info-foreground p-4 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Image src={image} alt="" fill sizes="250px" className="object-contain object-center p-6 pb-16 transition-transform duration-normal group-hover:scale-105" />
            <span className="relative flex w-full items-end justify-between gap-3 text-base leading-5.5 font-bold text-primary-foreground">
              <span className="max-w-36">{label}</span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-foreground transition-colors duration-fast group-hover:bg-muted">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div className="flex w-52 shrink-0 flex-col gap-4 rounded-popup bg-muted p-5">
        <Title level={2} as="p" className="leading-6.5 font-bold">{moreTitle}</Title>
        <div className="flex flex-col gap-3">
          {more.map(({ label, href }) => (
            <Link key={href} href={href} className="text-sm leading-5 text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
