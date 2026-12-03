// coding-standard: maintained
import Link from "next/link";
import { Sheet } from "@/components/common";
import { ProductList } from "@/components/product";
import { Alert } from "@/components/ui";
import { getSearchFacets, searchProducts } from "@/lib/data/products";
import { productSearchSchema } from "@/lib/schemas/productSearch";
import { searchHref } from "@/lib/searchHref";
import FilterForm from "./FilterForm";
import Pagination from "./Pagination";
import SortLinks from "./SortLinks";

type SearchResultsProps = Pick<PageProps<"/search">, "searchParams">;

export default async function SearchResults({ searchParams }: SearchResultsProps) {
  const search = productSearchSchema.parse(await searchParams);
  const [{ products, total, page, pageCount }, facets] = await Promise.all([
    searchProducts(search),
    getSearchFacets(),
  ]);
  const filterForm = <FilterForm search={search} facets={facets} />;

  return (
    <div className="flex items-start gap-6">
      <aside
        aria-label="Filters"
        className="hidden w-(--ds-layout-sidebar-width) shrink-0 lg:block"
      >
        {filterForm}
      </aside>

      <section className="min-w-0 flex-1">
        <h1 className="text-xl font-semibold wrap-break-word text-foreground">
          {search.q ? `Results for "${search.q}"` : "All products"}
        </h1>
        <p role="status" className="mt-1 text-sm text-muted-foreground">
          {total} {total === 1 ? "product" : "products"}
        </p>

        <div className="my-2 flex flex-wrap items-center gap-x-6">
          <div className="lg:hidden">
            <Sheet triggerLabel="Filters" title="Filters">
              {filterForm}
            </Sheet>
          </div>
          <SortLinks search={search} />
          <Link
            href={searchHref({ q: search.q, sort: search.sort })}
            className="inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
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
      </section>
    </div>
  );
}
