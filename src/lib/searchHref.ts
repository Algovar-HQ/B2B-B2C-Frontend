// coding-standard: maintained
import type { ProductSearch } from "@/schemas/productSearch.schema";

/** Builds a `/search` URL, leaving out empty and default values. */
export function searchHref(search: Partial<ProductSearch>) {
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
  return params.size ? `/search?${params}` : "/search";
}

/** A product attribute as the `spec` param writes it: "Material: Cotton". */
export const specParam = ({ name, value }: { name: string; value: string }) => `${name}: ${value}`;
