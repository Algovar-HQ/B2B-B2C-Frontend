// coding-standard: maintained
import { LinkTabs } from "@/components/common";
import { SupplierList } from "@/components/supplier";
import { Title } from "@/components/ui";
import { getSuppliers } from "@/services/suppliers";
import { productSearchSchema, type ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";
import ProductResults from "./ProductResults";

type SearchResultsProps = Pick<PageProps<"/search">, "searchParams">;

const tabs: { value: ProductSearch["tab"]; label: string }[] = [
  { value: "products", label: "Products" },
  { value: "suppliers", label: "Suppliers" },
  { value: "worldwide", label: "Worldwide" },
];

export default async function SearchResults({ searchParams }: SearchResultsProps) {
  const search = productSearchSchema.parse(await searchParams);

  return (
    <>
      <LinkTabs
        label="Search in"
        items={[
          { label: "AI Mode", href: "/ai-mode", active: false },
          ...tabs.map(({ value, label }) => ({
            label,
            href: searchHref({ q: search.q, tab: value }),
            active: value === search.tab,
          })),
        ]}
      />
      <Title level={1} className="my-2 wrap-break-word">
        {search.q
          ? `Results for "${search.q}"`
          : search.tab === "suppliers"
            ? "All suppliers"
            : "All products"}
      </Title>
      {search.tab === "suppliers" ? (
        <SupplierList suppliers={await getSuppliers({ q: search.q })} />
      ) : (
        <ProductResults search={search} />
      )}
    </>
  );
}
