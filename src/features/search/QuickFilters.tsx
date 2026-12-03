// coding-standard: maintained
import { LinkTabs } from "@/components/common";
import { countryName } from "@/lib/countryName";
import type { SearchFacets } from "@/services/products";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";

type QuickFiltersProps = { search: ProductSearch; facets: SearchFacets };

const LOW_ORDER = 10;

/** The most used filters as chips. A second click removes one. The rest is in `FilterForm`. */
export default function QuickFilters({ search, facets }: QuickFiltersProps) {
  const toggle = (label: string, active: boolean, filter: Partial<ProductSearch>) => {
    const cleared = Object.fromEntries(Object.keys(filter).map((key) => [key, undefined]));
    return { label, active, href: searchHref({ ...search, page: 1, ...(active ? cleared : filter) }) };
  };

  return (
    <>
      {search.tab === "worldwide" ? (
        <LinkTabs
          chips
          label="Supplier countries"
          items={facets.countries.map((country) =>
            toggle(countryName(country), search.country === country, { country }),
          )}
        />
      ) : (
        <LinkTabs
          chips
          label="Categories"
          items={facets.categories.map((category) =>
            toggle(category, search.category === category, { category }),
          )}
        />
      )}
      <LinkTabs
        chips
        label="Quick filters"
        items={[
          toggle("In stock", search.inStock === "on", { inStock: "on" }),
          toggle(`MOQ up to ${LOW_ORDER}`, search.maxOrder === LOW_ORDER, { maxOrder: LOW_ORDER }),
          ...facets.brands.map((brand) =>
            toggle(brand, search.brand.length === 1 && search.brand[0] === brand, {
              brand: [brand],
            }),
          ),
        ]}
      />
    </>
  );
}
