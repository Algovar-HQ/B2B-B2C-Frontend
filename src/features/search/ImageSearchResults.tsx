// coding-standard: maintained
import { SlidersHorizontal } from "lucide-react";
import { Sheet } from "@/components/common";
import UploadDropzone from "@/components/layout/UploadDropzone";
import { Alert, Button, Paragraph, Title } from "@/components/ui";
import { getResultProduct, getSearchFacets, getSearchText, searchProducts } from "@/services/products";
import { siteData } from "@/lib/site";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import CompareBar from "./CompareBar";
import FilterForm from "./FilterForm";
import ImageSearchGate from "./ImageSearchGate";
import MessagesDock from "./MessagesDock";
import Pagination from "./Pagination";
import ResultCard from "./ResultCard";
import SearchedProduct from "./SearchedProduct";

const PATH = "/image-search";

/**
 * Results of a picture, as on the reference site: the filters in a column on the left (a side panel below `lg`) and the
 * products on the right; above them the product the search started from, when the URL names one. Without a picture, the
 * upload area. Until an image search API exists, the results are the sample products.
 */
export default async function ImageSearchResults({ searchParams }: Pick<PageProps<"/image-search">, "searchParams">) {
  const search = productSearchSchema.parse(await searchParams);
  const [{ products, total, page, pageCount }, facets, text, searched] = await Promise.all([
    searchProducts(search),
    getSearchFacets(search.q),
    getSearchText(),
    search.product ? getResultProduct(search.product) : undefined,
  ]);
  const filters = { search, facets, text, action: PATH };

  return (
    <ImageSearchGate
      image={searched && { url: searched?.image, name: searched?.title }}
      upload={
        <div className="mx-auto max-w-150 rounded-search bg-surface p-5 shadow-search-panel">
          <Title level={1} className="text-center text-base leading-5.5 font-bold">{siteData.search.image.title}</Title>
          <UploadDropzone kind="image" />
        </div>
      }
    >
      {searched && <SearchedProduct product={searched} title={text.image.searched} text={text.card} />}
      <div className="flex gap-6">
        <aside aria-label={text.image.filters} className="hidden w-80 shrink-0 lg:block">
          <Title level={2} className="mb-5 text-xl leading-7.5">{text.image.filters}</Title>
          <FilterForm {...filters} side />
        </aside>

        <section className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <Title level={1} className="text-xl leading-6.5 font-medium">{text.image.title}</Title>
            <Sheet
              title={text.drawer.title}
              trigger={
                <Button variant="outline" className="min-h-9 shrink-0 rounded-full border-foreground px-4 font-medium lg:hidden">
                  <SlidersHorizontal aria-hidden="true" className="size-4" />
                  {text.image.filters}
                </Button>
              }
            >
              <FilterForm {...filters} />
            </Sheet>
          </div>
          <Paragraph role="status" className="sr-only">
            {total} {total === 1 ? "product" : "products"}
          </Paragraph>
          {total > 0 ? (
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <li key={product.id} className="flex">
                  <ResultCard product={product} query={search.q} text={text.card} />
                </li>
              ))}
            </ul>
          ) : (
            <Alert title="No products match your search" className="mt-4">
              Try fewer words, or clear the filters.
            </Alert>
          )}
          <Pagination search={search} page={page} pageCount={pageCount} text={text.pages} path={PATH} />
        </section>
      </div>
      <CompareBar text={text.compare} />
      <MessagesDock text={text.messages} />
    </ImageSearchGate>
  );
}
