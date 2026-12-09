// coding-standard: maintained
import type { ProductSearch } from "@/schemas/productSearch.schema";

/** Builds a `/search` URL (or one of `path`), leaving out empty and default values. */
export function searchHref(search: Partial<ProductSearch>, path = "/search") {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (Array.isArray(value)) {
      value.forEach((item) => params.append(key, item));
    } else if (
      value !== undefined &&
      value !== "" &&
      !(key === "page" && value === 1) &&
      !(key === "sort" && value === "best") &&
      !(key === "tab" && value === "products")
    ) {
      params.set(key, String(value));
    }
  }
  return params.size ? `${path}?${params}` : path;
}

/** Image search for the products that look like this one, as Find similar does on the reference site. */
export const similarHref = (slug = "") => `/image-search?product=${encodeURIComponent(slug)}`;

/** A product attribute as the `spec` param writes it: "Material: Cotton". */
export const specParam = ({ name, value }: { name: string; value: string }) => `${name}: ${value}`;
