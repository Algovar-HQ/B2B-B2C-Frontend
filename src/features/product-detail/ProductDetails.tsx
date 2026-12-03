// coding-standard: maintained
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductList, ReviewList } from "@/components/product";
import { SupplierBox } from "@/components/supplier";
import { Badge, Button } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { countryName } from "@/lib/countryName";
import { searchHref } from "@/lib/searchHref";
import { getProduct, getRelatedProducts } from "@/services/products";
import { getReviews } from "@/services/reviews";
import { getSupplierOf } from "@/services/suppliers";
import BuyBox from "./BuyBox";
import CouponStrip from "./CouponStrip";
import OptionFields from "./OptionFields";
import OrderProtection from "./OrderProtection";
import PriceTiers from "./PriceTiers";
import ProductAttributes from "./ProductAttributes";
import ProductCarousel from "./ProductCarousel";
import ProductGallery from "./ProductGallery";
import ProductJsonLd from "./ProductJsonLd";
import ProductSections from "./ProductSections";
import PurchaseForm from "./PurchaseForm";
import SeeReviews from "./SeeReviews";
import WishlistToggle from "./WishlistToggle";

type ProductDetailsProps = Pick<PageProps<"/products/[slug]">, "params">;

const linkClassName =
  "hover:underline focus-visible:outline-2 focus-visible:outline-ring";

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { slug } = await params;
  const [product, supplier, related, reviews] = await Promise.all([
    getProduct(slug),
    getSupplierOf(slug),
    getRelatedProducts(slug),
    getReviews([slug]),
  ]);
  if (!product) notFound();

  const attributes = [
    { name: "Brand", value: product.brand },
    { name: "Category", value: product.category },
    { name: "Supplier country", value: countryName(product.country) },
    ...product.specifications,
  ];
  const moreFromSupplier = supplier?.products.filter((item) => item.slug !== slug) ?? [];

  return (
    <article>
      <ProductJsonLd product={product} />
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-foreground">
        <Link href="/search" className={linkClassName}>
          All products
        </Link>
        <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
        <Link href={searchHref({ category: product.category })} className={linkClassName}>
          {product.category}
        </Link>
      </nav>

      <PurchaseForm product={product}>
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-6">
          <div className="flex min-w-0 flex-col gap-10">
            <div className="grid items-start gap-6 md:grid-cols-2">
              {/* On small screens the supplier comes last, on larger ones it sits below the images. */}
              <div className="contents md:flex md:min-w-0 md:flex-col md:gap-4 lg:sticky lg:top-(--layout-header-height)">
                <ProductGallery images={product.images}>
                  <Suspense>
                    <WishlistToggle slug={slug} />
                  </Suspense>
                </ProductGallery>
                {supplier && (
                  <div className="order-last md:order-none">
                    <SupplierBox supplier={supplier} />
                  </div>
                )}
              </div>

              <div className="min-w-0 divide-y divide-border rounded-surface border border-border bg-surface px-4 shadow-surface">
                <div className="py-4">
                  <h1 className="text-xl font-semibold text-foreground">{product.title}</h1>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 text-sm text-muted-foreground">
                    {reviews.length > 0 && (
                      <SeeReviews average={averageRating(reviews)} count={reviews.length} />
                    )}
                    {product.sold && <span>{product.sold}</span>}
                    {product.certificates.map(({ name }) => (
                      <Badge key={name}>{name}</Badge>
                    ))}
                  </div>
                </div>
                <div className="py-4">
                  {product.discountLabel && (
                    <p className="mb-3 flex items-center gap-2 text-sm">
                      <Badge variant="accent">{product.discountLabel}</Badge>
                      <span className="text-subtle line-through">{product.originalPrice}</span>
                    </p>
                  )}
                  <PriceTiers product={product} />
                  <div className="mt-4">
                    <CouponStrip coupon={product.coupon} currency={product.currency} />
                  </div>
                </div>
                <div className="py-4">
                  <OptionFields product={product} />
                </div>
                <div className="py-4">
                  <h2 className="text-base font-semibold text-foreground">Key attributes</h2>
                  <dl className="mt-3 grid grid-cols-2 gap-4 rounded-surface bg-surface-muted p-4 text-sm xl:grid-cols-3">
                    {attributes.slice(0, 6).map(({ name, value }) => (
                      <div key={name} className="min-w-0">
                        <dt className="text-muted-foreground">{name}</dt>
                        <dd className="font-semibold text-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <ProductCarousel title="Other products for you" products={related} />

            <ProductSections
              sections={[
                {
                  label: "Attributes",
                  title: "Attributes",
                  content: <ProductAttributes product={product} attributes={attributes} />,
                },
                {
                  label: "Reviews",
                  title: "Ratings and reviews",
                  content: (
                    <ReviewList productReviews={reviews} storeReviews={supplier?.reviews ?? []} />
                  ),
                },
                ...(supplier
                  ? [
                      {
                        label: "Supplier",
                        title: "About the supplier",
                        content: (
                          <>
                            <SupplierBox detailed supplier={supplier} />
                            <Button asChild variant="secondary" className="mt-4">
                              <Link href={`/suppliers/${supplier.slug}`}>Company profile</Link>
                            </Button>
                          </>
                        ),
                      },
                    ]
                  : []),
                {
                  label: "Description",
                  title: "Product description",
                  content: (
                    <p className="max-w-prose text-sm text-foreground">{product.description}</p>
                  ),
                },
              ]}
            />
          </div>

          <aside
            aria-label="Order"
            className="contents lg:sticky lg:top-(--layout-header-height) lg:block lg:max-h-[calc(100dvh-var(--layout-header-height)-1rem)] lg:overflow-y-auto lg:rounded-surface lg:border lg:border-border lg:bg-surface lg:p-4 lg:shadow-surface"
          >
            <div className="text-sm lg:mb-4">
              <h2 className="text-base font-semibold text-foreground">Shipping</h2>
              <p className="mt-2 text-muted-foreground">
                Shipping fee, tax and delivery date are not available yet. Request a quote to ask the
                supplier.
              </p>
              <div className="mt-4 border-t border-border pt-4">
                <OrderProtection />
              </div>
            </div>
            <BuyBox
              product={product}
              supplier={supplier && { name: supplier.name, responseTime: supplier.responseTime }}
            />
          </aside>
        </div>
      </PurchaseForm>

      {supplier && moreFromSupplier.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            More from {supplier.name}
          </h2>
          <ProductList products={moreFromSupplier} />
        </section>
      )}
    </article>
  );
}
