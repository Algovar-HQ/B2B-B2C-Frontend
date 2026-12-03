// coding-standard: maintained
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AttributeTable } from "@/components/common";
import { ProductList, ReviewList } from "@/components/product";
import { ChatButton, SupplierBox } from "@/components/supplier";
import { Button } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { getSupplier } from "@/services/suppliers";

type SupplierProfileProps = Pick<PageProps<"/suppliers/[slug]">, "params">;

export default async function SupplierProfile({ params }: SupplierProfileProps) {
  const { slug } = await params;
  const supplier = await getSupplier(slug);
  if (!supplier) notFound();
  const { name, products, reviews, capabilities } = supplier;

  return (
    <div className="flex flex-col gap-10">
      <div>
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-foreground">
          <Link
            href="/manufacturers"
            className="hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            Manufacturers
          </Link>
          <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
          <span>{name}</span>
        </nav>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold text-foreground">{name}</h1>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/rfq">Request a quote</Link>
            </Button>
            <ChatButton supplier={{ name, responseTime: supplier.responseTime }} />
          </div>
        </div>
        <SupplierBox detailed supplier={supplier} />
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Company profile</h2>
        <AttributeTable
          title="Overview"
          items={[
            { name: "Business type", value: supplier.type },
            { name: "Located in", value: countryName(supplier.country) },
            { name: "On the marketplace", value: supplier.years },
            {
              name: "Main categories",
              value: [...new Set(products.map((product) => product.category))].join(", "),
            },
            { name: "Customization", value: capabilities.join(", ") || "Not listed" },
            {
              name: "Lowest minimum order",
              value: String(Math.min(...products.map((product) => product.minOrder))),
            },
          ]}
        />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Products</h2>
        <ProductList products={products} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Store reviews</h2>
        <ReviewList storeReviews={reviews} />
      </section>
    </div>
  );
}
