// coding-standard: maintained
import { Sheet } from "@/components/common";
import { ProductList } from "@/components/product";
import { Alert, Paragraph, TextLink, Title } from "@/components/ui";
import { getSearchFacets, searchProducts } from "@/services/products";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";
import FilterForm from "./FilterForm";
import Pagination from "./Pagination";
import QuickFilters from "./QuickFilters";
import SortMenu from "./SortMenu";

export default async function ProductResults({ search }: { search: ProductSearch }) {
  const [{ products, total, page, pageCount }, facets] = await Promise.all([
    searchProducts(search),
    getSearchFacets(),
  ]);

  return (
    <>
      <QuickFilters search={search} facets={facets} />
      <div className="my-2 flex flex-wrap items-center gap-x-6">
        <Paragraph tone="muted" role="status">
          {total} {total === 1 ? "product" : "products"}
        </Paragraph>
        <SortMenu search={search} />
        <Sheet triggerLabel="More filters" title="Filters">
          <FilterForm search={search} facets={facets} />
        </Sheet>
        <TextLink
          href={searchHref({ q: search.q, tab: search.tab, sort: search.sort })}
          size="sm"
          className="inline-flex min-h-11 items-center"
        >
          Clear filters
        </TextLink>
      </div>

      <Title level={2} className="sr-only">Products</Title>
      {total > 0 ? (
        <ProductList products={products} />
      ) : (
        <Alert title="No products match your search">
          Check the spelling, try a more general word, or clear the filters.
        </Alert>
      )}
      <Pagination search={search} page={page} pageCount={pageCount} />
    </>
  );
}
