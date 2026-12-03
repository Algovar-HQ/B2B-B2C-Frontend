// coding-standard: maintained
import { LinkTabs } from "@/components/common";
import { SupplierList } from "@/components/supplier";
import { getSearchFacets } from "@/services/products";
import { getSuppliers } from "@/services/suppliers";
import { supplierSearchSchema, type SupplierSearch } from "@/schemas/supplierSearch.schema";

type ManufacturersViewProps = Pick<PageProps<"/manufacturers">, "searchParams">;

function manufacturersHref(search: SupplierSearch) {
  const filled = Object.entries(search).filter(([, value]) => value);
  return `/manufacturers?${new URLSearchParams(filled)}`;
}

/** Category tabs and capability chips above the list. Both are kept in the URL. */
export default async function ManufacturersView({ searchParams }: ManufacturersViewProps) {
  const search = supplierSearchSchema.parse(await searchParams);
  const [found, all, { categories }] = await Promise.all([
    getSuppliers(search),
    getSuppliers(),
    getSearchFacets(),
  ]);
  const capabilities = [...new Set(all.flatMap((supplier) => supplier.capabilities))].sort();

  return (
    <>
      <div className="rounded-surface border border-border bg-surface px-3 py-1">
        <LinkTabs
          label="Categories"
          items={["", ...categories].map((category) => ({
            label: category || "All categories",
            href: manufacturersHref({ ...search, category }),
            active: category === search.category,
          }))}
        />
        <LinkTabs
          chips
          label="Customization"
          items={capabilities.map((capability) => {
            const active = capability === search.capability;
            return {
              label: capability,
              href: manufacturersHref({ ...search, capability: active ? "" : capability }),
              active,
            };
          })}
        />
      </div>
      <SupplierList suppliers={found} />
    </>
  );
}
