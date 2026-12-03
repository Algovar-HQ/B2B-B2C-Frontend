// coding-standard: maintained
import "server-only";
import suppliers from "@/data/suppliers.json";
import { getProduct } from "@/lib/data/products";
import type { Supplier } from "@/types/supplier";

/** Suppliers with at least one product in `category`. Placeholder until the API exists. */
export async function getSuppliers(category?: string): Promise<Supplier[]> {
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
      return { ...supplier, products, capabilities: [...new Set(customization)] };
    }),
  );
  return all.filter(
    (supplier) =>
      !category || supplier.products.some((product) => product.category === category),
  );
}
