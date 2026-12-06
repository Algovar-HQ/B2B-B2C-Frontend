// coding-standard: maintained
import SupplierList from "@/components/supplier/SupplierList";
import { Title } from "@/components/ui";
import { getSearchText } from "@/services/products";
import { getSuppliers } from "@/services/suppliers";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import MessagesDock from "./MessagesDock";
import ProductResults from "./ProductResults";

type SearchResultsProps = Pick<PageProps<"/search">, "searchParams">;

/** The tab chosen in the header row: suppliers, or products (from all or from one country). */
export default async function SearchResults({ searchParams }: SearchResultsProps) {
  const search = productSearchSchema.parse(await searchParams);
  const { messages } = await getSearchText();

  return (
    <>
      {search.tab === "suppliers" ? (
        <>
          <Title level={1} className="my-2 wrap-break-word">
            {search.q ? `Results for "${search.q}"` : "All suppliers"}
          </Title>
          <SupplierList suppliers={await getSuppliers({ q: search.q })} />
        </>
      ) : (
        <ProductResults search={search} />
      )}
      <MessagesDock text={messages} />
    </>
  );
}
