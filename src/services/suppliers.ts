// coding-standard: maintained
import "server-only";
import suppliers from "@/data/suppliers.json";
import { getProduct, matchesQuery } from "@/services/products";
import { getReviews } from "@/services/reviews";
import type { SupplierSearch } from "@/schemas/supplierSearch.schema";
import type { Supplier } from "@/types/supplier";

/** Suppliers with at least one matching product. Placeholder until the API exists. */
export async function getSuppliers({
  q = "",
  category,
  capability = [],
  country = [],
}: Partial<SupplierSearch> = {}): Promise<Supplier[]> {
  const all = await Promise.all(
    suppliers.map(async ({ productSlugs, ...supplier }) => {
      const products = (await Promise.all(productSlugs.map(getProduct))).filter(
        (product) => product !== undefined,
      );
      const customization = products.flatMap((product) =>
        product.specifications
          .filter((specification) => specification.name === "Customization")
          .map((specification) => specification.value),
      );
      return {
        ...supplier,
        products,
        capabilities: [...new Set(customization)],
        reviews: await getReviews(productSlugs),
      };
    }),
  );
  return all.filter(
    (supplier) =>
      capability.every((chosen) => supplier.capabilities.includes(chosen)) &&
      (!country.length || country.includes(supplier.country)) &&
      supplier.products.some(
        (product) =>
          matchesQuery(product, q) && (!category || product.category === category),
      ),
  );
}

export async function getSupplier(slug: string) {
  return (await getSuppliers()).find((supplier) => supplier.slug === slug);
}

export async function getSupplierOf(productSlug: string) {
  const all = await getSuppliers();
  return all.find(({ products }) => products.some((product) => product.slug === productSlug));
}
