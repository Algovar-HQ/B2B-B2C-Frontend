// coding-standard: maintained
import Link from "next/link";
import { countryName } from "@/lib/countryName";
import { getSupplierOf } from "@/services/suppliers";

/** Who sells the product, and what else the supplier offers. */
export default async function SupplierBox({ productSlug }: { productSlug: string }) {
  const supplier = await getSupplierOf(productSlug);
  if (!supplier) return null;
  const others = supplier.products.filter((product) => product.slug !== productSlug);

  return (
    <section
      aria-labelledby="supplier-heading"
      className="rounded-surface border border-border bg-surface p-4 text-sm text-foreground"
    >
      <h2 id="supplier-heading" className="text-lg font-semibold">
        {supplier.name}
      </h2>
      <p className="mt-1 text-muted-foreground">
        {supplier.years}, {countryName(supplier.country)}
      </p>
      {supplier.capabilities.length > 0 && (
        <p className="mt-2">Customization: {supplier.capabilities.join(", ")}</p>
      )}
      {others.length > 0 && (
        <>
          <h3 className="mt-4 font-semibold">More from this supplier</h3>
          <ul>
            {others.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex min-h-11 items-center text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {product.title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
