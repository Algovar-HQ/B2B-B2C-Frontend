// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countryName } from "@/lib/countryName";
import { getProduct } from "@/services/products";
import { searchHref } from "@/lib/searchHref";
import ProductJsonLd from "./ProductJsonLd";
import PriceTiers from "./PriceTiers";
import PurchasePanel from "./PurchasePanel";
import SupplierBox from "./SupplierBox";

type ProductDetailsProps = Pick<PageProps<"/products/[slug]">, "params">;

const linkClassName =
  "text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring";

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const specifications = [
    { name: "Brand", value: product.brand },
    { name: "Supplier country", value: countryName(product.country) },
    ...product.specifications,
  ];

  return (
    <article>
      <ProductJsonLd product={product} />
      <nav aria-label="Breadcrumb" className="mb-4 flex gap-2 text-sm">
        <Link href="/search" className={linkClassName}>
          All products
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">/</span>
        <Link
          href={searchHref({ category: product.category })}
          className={linkClassName}
        >
          {product.category}
        </Link>
      </nav>

      <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* On small screens the supplier comes last, on large ones it sits below the image. */}
        <div className="contents lg:flex lg:flex-col lg:gap-6">
          <div className="relative aspect-square overflow-hidden rounded-surface bg-media">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              preload
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="order-last lg:order-none">
            <SupplierBox productSlug={product.slug} />
          </div>
        </div>

        <div className="min-w-0">
          <h1 className="text-xl font-semibold text-foreground">{product.title}</h1>
          <div className="mt-2 flex flex-wrap gap-x-4 text-sm text-muted-foreground">
            <span>{product.moq}</span>
            {product.sold && <span>{product.sold}</span>}
          </div>

          <div className="my-6 border-y border-border py-4">
            <PriceTiers tiers={product.tiers} currency={product.currency} unit={product.unit} />
          </div>

          <h2 className="text-lg font-semibold text-foreground">Key attributes</h2>
          <dl className="mt-2 grid grid-cols-2 gap-4 rounded-surface bg-surface-muted p-4 text-sm">
            {specifications.map((specification) => (
              <div key={specification.name}>
                <dt className="text-muted-foreground">{specification.name}</dt>
                <dd className="font-semibold text-foreground">{specification.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-6 text-lg font-semibold text-foreground">Description</h2>
          <p className="mt-2 max-w-prose text-sm text-foreground">{product.description}</p>
        </div>

        <PurchasePanel product={product} />
      </div>
    </article>
  );
}
