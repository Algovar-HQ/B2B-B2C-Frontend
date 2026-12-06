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
    { value: categories.filter((category) => category.image).length, label: stats.categories },
    { value: markets.length, label: stats.countries },
  ];

  return (
    <div className="flex h-75 gap-5">
      <div className="flex min-w-0 flex-1 overflow-hidden rounded-popup">
        <div className="flex w-61 shrink-0 flex-col gap-3 bg-menu-info p-5 text-menu-info-foreground">
          <Title level={1} as="p" className="leading-8 font-bold text-menu-info-foreground">{title}</Title>
          <dl className="flex gap-2">
            {figures.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse gap-0.5">
                <Text as="dt" size="xs">{label}</Text>
                <Text as="dd" size="xl" strong className="leading-6.5 font-bold">{value}</Text>
              </div>
            ))}
          </dl>
          <Link
            href={explore.href}
            className="mt-auto inline-flex min-h-10 items-center self-start rounded-full bg-menu-info-foreground px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
          >
            {explore.label}
          </Link>
        </div>
        {cards.map(({ label, href, image }) => (
          <Link
            key={href}
            href={href}
            className="group relative flex min-w-0 flex-1 items-end bg-muted p-3 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Image src={image} alt="" fill sizes="250px" className="object-contain p-8" />
            <span className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-backdrop-menu to-transparent" />
            <span className="relative flex w-full items-center justify-between gap-3 text-base leading-5.5 font-bold text-primary-foreground">
              {label}
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-foreground group-hover:bg-muted">
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div className="flex w-50 shrink-0 flex-col gap-4 rounded-popup bg-muted p-5">
        <Title level={2} as="p" className="font-bold">{moreTitle}</Title>
        {more.map(({ label, href }) => (
          <Link key={href} href={href} className="text-sm hover:underline focus-visible:outline-2 focus-visible:outline-ring">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
