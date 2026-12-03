// coding-standard: maintained
import type { Metadata } from "next";
import { ProductGrid } from "@/components/product";
import { countryName } from "@/lib/countryName";
import { getSearchFacets, searchProducts } from "@/lib/data/products";
import { productSearchSchema } from "@/lib/schemas/productSearch";
import { searchHref } from "@/lib/searchHref";

export const metadata: Metadata = {
  title: "Worldwide",
  description: "Browse products by supplier country.",
};

export default async function WorldwidePage() {
  const { countries } = await getSearchFacets();
  const sections = await Promise.all(
    countries.map(async (country) => ({
      country,
      ...(await searchProducts(productSearchSchema.parse({ country }))),
    })),
  );

  return (
    <div className="space-y-8">
      <h1 className="text-xl font-semibold text-foreground">Products by supplier country</h1>
      {sections.map(({ country, products, total }) => (
        <ProductGrid
          key={country}
          id={country}
          title={countryName(country)}
          description={`${total} ${total === 1 ? "product" : "products"}`}
          products={products}
          href={searchHref({ country })}
        />
      ))}
    </div>
  );
}
