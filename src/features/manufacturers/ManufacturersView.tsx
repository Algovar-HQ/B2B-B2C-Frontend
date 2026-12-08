// coding-standard: maintained
import Link from "next/link";
import { DropdownMenu, ScrollRow } from "@/components/common";
import SupplierList from "@/components/supplier/SupplierList";
import { countryName } from "@/lib/countryName";
import { cn, sanitize } from "@/lib/utils";
import { getSearchFacets } from "@/services/products";
import { getSuppliers } from "@/services/suppliers";
import { supplierSearchSchema, type SupplierSearch } from "@/schemas/supplierSearch.schema";
import type { ManufacturersData } from "@/types/manufacturers";
import CategoryTabs from "./CategoryTabs";

type ManufacturersViewProps = Pick<PageProps<"/manufacturers">, "searchParams"> & { text?: ManufacturersData["list"] };

function manufacturersHref(search: SupplierSearch) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    [value].flat().filter(Boolean).forEach((item) => params.append(key, item));
  }
  return `/manufacturers${params.size ? `?${params}` : ""}#suppliers`;
}

/** Suppliers shown at first and added each time the end of the list comes near. */
const BATCH = 3;

const toggled = (values: string[], value: string) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

const chipClassName =
  "inline-flex h-8 shrink-0 items-center rounded-full border px-4 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-ring";

/** Category tabs, customization chips and the supplier country above the list. All are kept in the URL. */
export default async function ManufacturersView({ searchParams, text }: ManufacturersViewProps) {
  const search = supplierSearchSchema.parse(await searchParams);
  const [found, all, facets] = await Promise.all([getSuppliers(search), getSuppliers(), getSearchFacets()]);
  const suppliers = sanitize(all, "array");
  const categories = sanitize(sanitize(facets).categories, "array");
  const capabilities = [...new Set(suppliers.flatMap((supplier) => sanitize(supplier?.capabilities, "array")))].sort();
  const countries = [...new Set(suppliers.map((supplier) => supplier?.country))].sort();

  return (
    <section id="suppliers" aria-label={text?.all ?? ""} className="mt-8 scroll-mt-32">
      <div className="rounded-xl bg-surface">
        <CategoryTabs
          label={text?.all ?? ""}
          moreLabel={text?.more ?? ""}
          viewMoreLabel={text?.viewMore ?? ""}
          items={["", ...categories].map((category) => ({
            label: category || (text?.all ?? ""),
            href: manufacturersHref({ ...search, category }),
            active: category === search.category,
          }))}
        />
        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
          <ScrollRow label={text?.capabilities ?? ""} moreLabel={text?.more ?? ""} className="gap-3">
            {capabilities.map((capability) => {
              const active = search.capability.includes(capability);
              return (
                <Link
                  key={capability}
                  href={manufacturersHref({ ...search, capability: toggled(search.capability, capability) })}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    chipClassName,
                    active ? "border-foreground bg-surface text-foreground" : "border-transparent bg-muted text-muted-foreground hover:text-foreground",
                  )}
                >
                  {capability}
                </Link>
              );
            })}
          </ScrollRow>
          <DropdownMenu
            triggerLabel={search.country.length ? search.country.map(countryName).join(", ") : (text?.country ?? "")}
            triggerClassName={cn(
              chipClassName,
              "min-h-0 gap-1 self-start hover:no-underline sm:self-auto",
              search.country.length ? "border-foreground bg-surface text-foreground" : "border-transparent bg-muted text-muted-foreground",
            )}
            items={[
              { label: text?.allCountries ?? "", href: manufacturersHref({ ...search, country: [] }), selected: !search.country.length },
              ...countries.map((country) => ({
                label: countryName(country),
                href: manufacturersHref({ ...search, country: [country] }),
                selected: search.country.length === 1 && search.country[0] === country,
              })),
            ]}
          />
        </div>
      </div>
      <SupplierList suppliers={sanitize(found, "array")} batch={BATCH} />
    </section>
  );
}
