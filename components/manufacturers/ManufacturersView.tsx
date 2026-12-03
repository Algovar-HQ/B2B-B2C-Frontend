// coding-standard: maintained
import { LinkTabs } from "@/components/common";
import { Alert } from "@/components/ui";
import { getSearchFacets } from "@/lib/data/products";
import { getSuppliers } from "@/lib/data/suppliers";
import SupplierCard from "./SupplierCard";

type ManufacturersViewProps = Pick<PageProps<"/manufacturers">, "searchParams">;

/** `?category=` narrows the list, as the category links do. */
export default async function ManufacturersView({ searchParams }: ManufacturersViewProps) {
  const { category } = await searchParams;
  const selected = typeof category === "string" ? category : undefined;
  const [suppliers, { categories }] = await Promise.all([
    getSuppliers(selected),
    getSearchFacets(),
  ]);

  return (
    <>
      <LinkTabs
        label="Categories"
        items={[
          { label: "All categories", href: "/manufacturers", active: !selected },
          ...categories.map((name) => ({
            label: name,
            href: `/manufacturers?${new URLSearchParams({ category: name })}`,
            active: name === selected,
          })),
        ]}
      />
      <p role="status" className="my-2 text-sm text-muted-foreground">
        {suppliers.length} {suppliers.length === 1 ? "manufacturer" : "manufacturers"}
      </p>
      {suppliers.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {suppliers.map((supplier) => (
            <SupplierCard key={supplier.name} supplier={supplier} />
          ))}
        </ul>
      ) : (
        <Alert title="No manufacturers in this category">Choose another category.</Alert>
      )}
    </>
  );
}
