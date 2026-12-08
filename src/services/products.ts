// coding-standard: maintained
import "server-only";
import catalog from "@/data/catalog.json";
import homepage from "@/data/homepage.json";
import details from "@/data/product-details.json";
import reviews from "@/data/reviews.json";
import searchText from "@/data/search.json";
import suppliers from "@/data/suppliers.json";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { averageRating } from "@/lib/averageRating";
import { searchHref, specParam } from "@/lib/searchHref";
import type { CatalogProduct, Product, ProductDetail, ResultProduct } from "@/types/product";
import type { Review } from "@/types/review";
import type { SearchSuggestion } from "@/types/searchSuggestion";

const PAGE_SIZE = 10;
const MAX_SUGGESTIONS = 10;
const MAX_RELATED = 8;

// Placeholder until the API exists: it will do the filtering, sorting and paging.
const facts: Record<string, Omit<CatalogProduct, keyof Product> & { inStock: boolean }> =
  catalog.products;
const reviewsOf = (slugs: string[]) =>
  slugs.flatMap((slug) => (reviews as Record<string, Review[]>)[slug] ?? []);

/** What a result card shows of the supplier. Every figure is sample data. */
function supplierSummary(slug: string): ResultProduct["supplier"] {
  const supplier = suppliers.find(({ productSlugs }) => productSlugs.includes(slug));
  if (!supplier) return undefined;
  const supplierReviews = reviewsOf(supplier.productSlugs);
  return {
    slug: supplier.slug,
    name: supplier.name,
    type: supplier.type,
    years: supplier.years,
    rating: supplierReviews.length ? Number(averageRating(supplierReviews)) : undefined,
    reviewCount: supplierReviews.length,
    facts: [
      ...(supplierReviews.length ? [`${supplierReviews.length} store reviews`] : []),
      `Answers within ${supplier.responseTime}`,
      `${supplier.onTimeDispatch} on-time dispatch`,
      `${supplier.buyersServed} buyers served`,
    ],
  };
}

const products: ResultProduct[] = homepage.featured.products.map((product) => {
  const { images, unit, specifications, certificates } = details[product.id as keyof typeof details];
  const supplier = supplierSummary(product.slug);
  return {
    ...product,
    ...facts[product.id],
    supplierYears: supplier?.years,
    images,
    unit,
    specifications,
    certificates,
    supplier,
  };
});

const unique = (values: string[]) => [...new Set(values)].sort();

/** True when every word of `query` is in the title, category or brand. */
export function matchesQuery(product: CatalogProduct, query: string) {
  const searchable = `${product.title} ${product.category} ${product.brand}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => searchable.includes(word));
}

/** Within one attribute any chosen value matches; every chosen attribute must match. */
function matchesSpecs(product: ResultProduct, specs: string[]) {
  const names = new Set(specs.map((spec) => spec.split(": ")[0]));
  return [...names].every((name) =>
    product.specifications.some(
      (specification) => specification.name === name && specs.includes(specParam(specification)),
    ),
  );
}

function matches(product: ResultProduct, search: ProductSearch) {
  const { supplier } = product;
  return (
    matchesQuery(product, search.q) &&
    (!search.category || product.category === search.category) &&
    (!search.brand.length || search.brand.includes(product.brand)) &&
    (!search.country.length || search.country.includes(product.country)) &&
    matchesSpecs(product, search.spec) &&
    (!search.certificate.length ||
      product.certificates.some(({ name }) => search.certificate.includes(name))) &&
    (search.minRating === undefined || (supplier?.rating ?? 0) >= search.minRating) &&
    (search.minYears === undefined || parseInt(supplier?.years ?? "0") >= search.minYears) &&
    (!search.manufacturer || supplier?.type === "Manufacturer") &&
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
export async function getRelatedProducts(slug: string): Promise<CatalogProduct[]> {
  const category = products.find((product) => product.slug === slug)?.category;
  const others = products.filter((product) => product.slug !== slug);
  return [
    ...others.filter((product) => product.category === category),
    ...others.filter((product) => product.category !== category),
  ].slice(0, MAX_RELATED);
}

/** Values the search filters offer, from the products that match `query`. */
export async function getSearchFacets(query = "") {
  const found = products.filter((product) => matchesQuery(product, query));
  const specifications = found.flatMap((product) => product.specifications);
  return {
    currency: catalog.currency,
    categories: unique(found.map((product) => product.category)),
    brands: unique(found.map((product) => product.brand)),
    countries: unique(found.map((product) => product.country)),
    certificates: unique(found.flatMap((product) => product.certificates.map(({ name }) => name))),
    /** Each attribute with its values, such as Material: Canvas, Cotton. */
    specs: unique(specifications.map(({ name }) => name)).map((name) => ({
      name,
      values: unique(
        specifications.filter((specification) => specification.name === name).map(({ value }) => value),
      ),
    })),
  };
}

/** Text of the search results page. */
export async function getSearchText() {
  return searchText;
}

export type SearchFacets = Awaited<ReturnType<typeof getSearchFacets>>;
