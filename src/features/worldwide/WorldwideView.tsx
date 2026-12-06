// coding-standard: maintained
import { LinkTabs } from "@/components/common";
import { ProductGrid } from "@/components/product";
import { countryName } from "@/lib/countryName";
import { getSearchFacets, searchProducts } from "@/services/products";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";

type WorldwideViewProps = Pick<PageProps<"/worldwide">, "searchParams">;

/** One section per supplier country. `?country=` shows only the chosen ones. */
export default async function WorldwideView({ searchParams }: WorldwideViewProps) {
  const { country: selected } = productSearchSchema.parse(await searchParams);
  const { countries } = await getSearchFacets();
  const chosen = countries.filter((country) => selected.includes(country));
  const shown = chosen.length ? chosen : countries;
  const sections = await Promise.all(
    shown.map(async (country) => ({
      country,
      ...(await searchProducts(productSearchSchema.parse({ country }))),
    })),
  );

  return (
    <div className="space-y-8">
      <LinkTabs
        label="Supplier countries"
        items={[
          { label: "All", href: "/worldwide", active: shown.length === countries.length },
          ...countries.map((country) => ({
            label: countryName(country),
            href: `/worldwide?country=${country}`,
            active: selected.includes(country),
          })),
        ]}
      />
      {sections.map(({ country, products, total }) => (
        <ProductGrid
          key={country}
          title={countryName(country)}
          description={`${total} ${total === 1 ? "product" : "products"}`}
          products={products}
          href={searchHref({ tab: "worldwide", country: [country] })}
        />
      ))}
    </div>
  );
}
