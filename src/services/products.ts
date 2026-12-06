// coding-standard: maintained
import "server-only";
import catalog from "@/data/catalog.json";
import homepage from "@/data/homepage.json";
import details from "@/data/product-details.json";
import suppliers from "@/data/suppliers.json";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";
import type { CatalogProduct, Product, ProductDetail } from "@/types/product";
import type { SearchSuggestion } from "@/types/searchSuggestion";

const PAGE_SIZE = 10;
const MAX_SUGGESTIONS = 10;
const MAX_RELATED = 8;

// Placeholder until the API exists: it will do the filtering, sorting and paging.
const facts: Record<string, Omit<CatalogProduct, keyof Product> & { inStock: boolean }> =
  catalog.products;
const products: CatalogProduct[] = homepage.featured.products.map(
  (product) => ({
    ...product,
    ...facts[product.id],
    supplierYears: suppliers.find(({ productSlugs }) => productSlugs.includes(product.slug))?.years,
  }),
);

const unique = (values: string[]) => [...new Set(values)].sort();

/** True when every word of `query` is in the title, category or brand. */
export function matchesQuery(product: CatalogProduct, query: string) {
  const searchable = `${product.title} ${product.category} ${product.brand}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => searchable.includes(word));
}

function matches(product: CatalogProduct, search: ProductSearch) {
  return (
    matchesQuery(product, search.q) &&
    (!search.category || product.category === search.category) &&
    (!search.brand.length || search.brand.includes(product.brand)) &&
    (!search.country || product.country === search.country) &&
    (search.minPrice === undefined || product.maxPrice >= search.minPrice) &&
    (search.maxPrice === undefined || product.minPrice <= search.maxPrice) &&
    (search.maxOrder === undefined || product.minOrder <= search.maxOrder) &&
    (!search.inStock || product.inStock)
  );
}

const comparators = {
  best: () => 0,
  "price-asc": (first, second) => first.minPrice - second.minPrice,
  "price-desc": (first, second) => second.minPrice - first.minPrice,
  moq: (first, second) => first.minOrder - second.minOrder,
} satisfies Record<
  ProductSearch["sort"],
  (first: CatalogProduct, second: CatalogProduct) => number
>;

export async function searchProducts(search: ProductSearch) {
  const found = products
    .filter((product) => matches(product, search))
    .sort(comparators[search.sort]);
  const pageCount = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(search.page, pageCount);

  return {
    products: found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: found.length,
    page,
    pageCount,
  };
}

/** Categories and products for the search box. */
export async function getSearchSuggestions(query: string): Promise<SearchSuggestion[]> {
  const categories = unique(products.map((product) => product.category)).filter((category) =>
    category.toLowerCase().includes(query.toLowerCase()),
  );
  return [
    ...categories.map((category) => ({
      label: category,
      href: searchHref({ category }),
    })),
    ...products
      .filter((product) => matchesQuery(product, query))
      .map((product) => ({
        label: product.title,
        href: `/products/${product.slug}`,
      })),
  ].slice(0, MAX_SUGGESTIONS);
}

export async function getProductSlugs() {
  return products.map((product) => product.slug);
}

export async function getProduct(slug: string): Promise<ProductDetail | undefined> {
  const product = products.find((item) => item.slug === slug);
  return (
    product && {
      ...product,
      ...details[product.id as keyof typeof details],
      currency: catalog.currency,
      coupon: catalog.coupon,
    }
  );
}

/** Other products, those of the same category first. */
export async function getRelatedProducts(slug: string): Promise<Product[]> {
  const category = products.find((product) => product.slug === slug)?.category;
  const others = products.filter((product) => product.slug !== slug);
  return [
    ...others.filter((product) => product.category === category),
    ...others.filter((product) => product.category !== category),
  ].slice(0, MAX_RELATED);
}

/** Values the search filters offer. */
export async function getSearchFacets() {
  return {
    currency: catalog.currency,
    categories: unique(products.map((product) => product.category)),
    brands: unique(products.map((product) => product.brand)),
    countries: unique(products.map((product) => product.country)),
  };
}

export type SearchFacets = Awaited<ReturnType<typeof getSearchFacets>>;
