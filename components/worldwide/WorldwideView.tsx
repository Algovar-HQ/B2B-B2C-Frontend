// coding-standard: maintained
import { LinkTabs } from "@/components/common";
import { ProductGrid } from "@/components/product";
import { countryName } from "@/lib/countryName";
import { getSearchFacets, searchProducts } from "@/lib/data/products";
import { productSearchSchema } from "@/lib/schemas/productSearch";
import { searchHref } from "@/lib/searchHref";

type WorldwideViewProps = Pick<PageProps<"/worldwide">, "searchParams">;

/** One section per supplier country. `?country=` shows a single one. */
export default async function WorldwideView({ searchParams }: WorldwideViewProps) {
  const { country: selected } = productSearchSchema.parse(await searchParams);
  const { countries } = await getSearchFacets();
  const shown = countries.includes(selected) ? [selected] : countries;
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
            active: country === selected,
          })),
        ]}
      />
      {sections.map(({ country, products, total }) => (
        <ProductGrid
          key={country}
          id={country}
          title={countryName(country)}
          description={`${total} ${total === 1 ? "product" : "products"}`}
          products={products}
          href={searchHref({ tab: "worldwide", country })}
        />
      ))}
    </div>
  );
}
