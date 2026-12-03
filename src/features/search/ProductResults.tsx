// coding-standard: maintained
import Link from "next/link";
import { Sheet } from "@/components/common";
import { ProductList } from "@/components/product";
import { Alert } from "@/components/ui";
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
        <p role="status" className="text-sm text-muted-foreground">
          {total} {total === 1 ? "product" : "products"}
        </p>
        <SortMenu search={search} />
        <Sheet triggerLabel="More filters" title="Filters">
          <FilterForm search={search} facets={facets} />
        </Sheet>
        <Link
          href={searchHref({ q: search.q, tab: search.tab, sort: search.sort })}
          className="inline-flex min-h-11 items-center text-sm font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          Clear filters
        </Link>
      </div>

      <h2 className="sr-only">Products</h2>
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
