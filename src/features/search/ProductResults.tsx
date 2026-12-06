// coding-standard: maintained
import { Alert, Badge, Paragraph, Title } from "@/components/ui";
import { getSearchFacets, getSearchText, searchProducts } from "@/services/products";
import { getSuppliers } from "@/services/suppliers";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import CompareBar from "./CompareBar";
import FilterBar from "./FilterBar";
import Pagination from "./Pagination";
import RecommendedSuppliers from "./RecommendedSuppliers";
import ResultCard from "./ResultCard";
import ResultsHeading from "./ResultsHeading";
import SortMenu from "./SortMenu";

/** Products and Worldwide results: heading, filter chips, cards to compare, suppliers and pages. */
export default async function ProductResults({ search }: { search: ProductSearch }) {
  const [{ products, total, page, pageCount }, facets, text, suppliers] = await Promise.all([
    searchProducts(search),
    getSearchFacets(search.q),
    getSearchText(),
    getSuppliers({ q: search.q }),
  ]);

  return (
    <>
      <ResultsHeading text={text} query={search.q}>
        <Badge variant="outline">Sample data</Badge>
        <SortMenu search={search} />
      </ResultsHeading>
      <FilterBar search={search} facets={facets} text={text} />

      <Title level={2} className="sr-only">Products</Title>
      <Paragraph role="status" className="sr-only">
        {total} {total === 1 ? "product" : "products"}
      </Paragraph>
      {total > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <li key={product.id} className="flex">
              <ResultCard product={product} query={search.q} text={text.card} />
            </li>
          ))}
        </ul>
      ) : (
        <Alert title="No products match your search" className="mt-4">
          Check the spelling, try a more general word, or clear the filters.
        </Alert>
      )}
      <CompareBar text={text.compare} />

      {suppliers.length > 0 && (
        <RecommendedSuppliers suppliers={suppliers} query={search.q} text={text.suppliers} minOrderLabel={text.card.minOrder} />
      )}
      <Pagination search={search} page={page} pageCount={pageCount} text={text.pages} />
    </>
  );
}
