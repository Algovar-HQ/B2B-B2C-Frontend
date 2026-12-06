// coding-standard: maintained
import { X } from "lucide-react";
import Link from "next/link";
import { ScrollRow, Sheet } from "@/components/common";
import { Button, Text, TextLink } from "@/components/ui";
import type { SearchFacets } from "@/services/products";
import { chipValues, type ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref, specParam } from "@/lib/searchHref";
import { cn } from "@/lib/utils";
import type { SearchText } from "@/types/searchText";
import FilterForm from "./FilterForm";

type FilterBarProps = {
  search: ProductSearch;
  facets: SearchFacets;
  text: Pick<SearchText, "filters" | "drawer">;
};

type Chip = { label: string; active: boolean; filter: Partial<ProductSearch> };

const { lowOrder: LOW_ORDER, minYears: MIN_YEARS, minRating: MIN_RATING } = chipValues;

/** Adds `value` to a repeatable param, or takes it out when it is in. */
const toggled = (values: string[], value: string) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

/** One row of filter chips with its label. Chosen chips come first, with a cross; a second click removes one. */
function ChipRow({ label, moreLabel, removeLabel, chips, search }: {
  label: string;
  moreLabel: string;
  removeLabel: string;
  chips: Chip[];
  search: ProductSearch;
}) {
  const sorted = [...chips.filter((chip) => chip.active), ...chips.filter((chip) => !chip.active)];

  return (
    <div className="flex items-center gap-3">
      <Text strong className="shrink-0 text-base leading-5.5">{label}</Text>
      <ScrollRow label={label} moreLabel={moreLabel} className="gap-2" arrowClassName="border-transparent">
        {sorted.map(({ label: chipLabel, active, filter }) => (
          <Link
            key={chipLabel}
            href={searchHref({ ...search, page: 1, ...filter })}
            aria-current={active ? "true" : undefined}
            aria-label={active ? `${removeLabel} ${chipLabel}` : undefined}
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-2 rounded-full border bg-surface px-4 text-sm leading-5 font-medium whitespace-nowrap hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring",
              active ? "border-2 border-foreground" : "border-border",
            )}
          >
            {chipLabel}
            {active && <X aria-hidden="true" className="size-4" />}
          </Link>
        ))}
      </ScrollRow>
    </div>
  );
}

/** Attribute chips of the products found, chips by supplier and stock, then More filters and Clear all. */
export default function FilterBar({ search, facets, text }: FilterBarProps) {
  const { filters } = text;
  const attributes: Chip[] = facets.specs.flatMap(({ name, values }) =>
    values.map((value) => {
      const spec = specParam({ name, value });
      return { label: `${value} ${name}`, active: search.spec.includes(spec), filter: { spec: toggled(search.spec, spec) } };
    }),
  );
  const selectBy: Chip[] = [
    { label: filters.inStock, active: !!search.inStock, filter: { inStock: search.inStock ? undefined : "on" } },
    {
      label: filters.lowOrder,
      active: search.maxOrder === LOW_ORDER,
      filter: { maxOrder: search.maxOrder === LOW_ORDER ? undefined : LOW_ORDER },
    },
    {
      label: filters.manufacturer,
      active: !!search.manufacturer,
      filter: { manufacturer: search.manufacturer ? undefined : "on" },
    },
    {
      label: filters.years,
      active: search.minYears === MIN_YEARS,
      filter: { minYears: search.minYears === MIN_YEARS ? undefined : MIN_YEARS },
    },
    {
      label: filters.rating,
      active: search.minRating === MIN_RATING,
      filter: { minRating: search.minRating === MIN_RATING ? undefined : MIN_RATING },
    },
    ...facets.countries.map((country) => ({
      label: `${country} ${filters.countrySupplier}`,
      active: search.country.includes(country),
      filter: { country: toggled(search.country, country) },
    })),
  ];
  const rows = { moreLabel: filters.showMore, removeLabel: filters.remove, search };

  return (
    <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {attributes.length > 0 && <ChipRow label={filters.attributes} chips={attributes} {...rows} />}
        <ChipRow label={filters.selectBy} chips={selectBy} {...rows} />
      </div>
      <span aria-hidden="true" className="hidden h-16 w-px bg-border sm:block" />
      <div className="flex items-center gap-4 sm:flex-col sm:gap-3">
        <Sheet
          title={text.drawer.title}
          trigger={
            <Button variant="outline" className="min-h-9 rounded-full border-foreground px-4 font-medium">
              {filters.more}
            </Button>
          }
        >
          <FilterForm search={search} facets={facets} text={text} />
        </Sheet>
        <TextLink href={searchHref({ q: search.q, tab: search.tab, sort: search.sort })} size="sm" className="font-medium text-foreground underline">
          {filters.clearAll}
        </TextLink>
      </div>
    </div>
  );
}
