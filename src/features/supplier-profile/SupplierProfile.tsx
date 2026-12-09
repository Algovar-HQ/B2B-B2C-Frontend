// coding-standard: maintained
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AttributeTable, Breadcrumb } from "@/components/common";
import { ProductList, ReviewList } from "@/components/product";
import WishlistToggle from "@/components/product/WishlistToggle";
import { ChatButton, SupplierBox } from "@/components/supplier";
import { Button, Title } from "@/components/ui";
import { chatContact } from "@/lib/chatTopics";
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
        <Breadcrumb items={[{ label: "Manufacturers", href: "/manufacturers" }, { label: name }]} />
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Title level={1}>{name}</Title>
          <div className="flex flex-wrap gap-3">
            <Suspense>
              <WishlistToggle kind="supplier" slug={slug} />
            </Suspense>
            <Button asChild>
              <Link href="/rfq">Request a quote</Link>
            </Button>
            <ChatButton contact={chatContact(supplier)} />
          </div>
        </div>
        <SupplierBox detailed supplier={supplier} />
      </div>

      <section>
        <Title level={2} className="mb-4">Company profile</Title>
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
        <Title level={2} className="mb-4">Products</Title>
        <ProductList products={products} />
      </section>

      <section>
        <Title level={2} className="mb-4">Store reviews</Title>
        <ReviewList storeReviews={reviews} />
      </section>
    </div>
  );
}
