// coding-standard: maintained
import { ChevronRight, Flag, Palette } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumb } from "@/components/common";
import { ProductCard, ReviewList } from "@/components/product";
import WishlistToggle from "@/components/product/WishlistToggle";
import { SupplierBox } from "@/components/supplier";
import { Paragraph, Title } from "@/components/ui";
import { chatContact } from "@/lib/chatTopics";
import { countryName } from "@/lib/countryName";
import { searchHref } from "@/lib/searchHref";
import { sanitize } from "@/lib/utils";
import { getProduct, getRelatedProducts } from "@/services/products";
import { getReviews } from "@/services/reviews";
import { getSupplierOf } from "@/services/suppliers";
import BuyButtons from "./BuyButtons";
import HistoryRecorder from "./HistoryRecorder";
import KnowSupplier from "./KnowSupplier";
import OrderPanel from "./OrderPanel";
import ProductAttributes from "./ProductAttributes";
import ProductCarousel from "./ProductCarousel";
import ProductGallery from "./ProductGallery";
import ProductJsonLd from "./ProductJsonLd";
import ProductOverview from "./ProductOverview";
import ProductSections from "./ProductSections";
import ProductSidePanel from "./ProductSidePanel";
import PurchaseForm from "./PurchaseForm";
import SaleBanner from "./SaleBanner";
import { roundButtonClassName } from "./roundButton";

type ProductDetailsProps = Pick<PageProps<"/products/[slug]">, "params">;

const MORE_FROM_SUPPLIER_ID = "more-from-supplier";

/**
 * Product page in the layout of the reference site: pictures and supplier, the product, and the order panel in three
 * columns; then recommendations and the sections beside a panel that stays in view; then more products and searches.
 */
export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { slug } = await params;
  const [product, supplier, relatedList, reviewList] = await Promise.all([
    getProduct(slug),
    getSupplierOf(slug),
    getRelatedProducts(slug),
    getReviews([slug]),
  ]);
  if (!product) notFound();

  const related = sanitize(relatedList, "array");
  const reviews = sanitize(reviewList, "array");
  const specifications = sanitize(product?.specifications, "array");
  const attributes = [
    { name: "Brand", value: product?.brand },
    { name: "Category", value: product?.category },
    { name: "Supplier country", value: countryName(product?.country) },
    ...specifications,
  ];
  const customization = specifications
    .filter((specification) => specification?.name === "Customization")
    .flatMap((specification) => specification?.value?.split(", "));
  const moreFromSupplier = sanitize(supplier?.products, "array").filter((item) => item?.slug !== slug);
  const contact = supplier && chatContact(supplier);
  // Under the gallery from `md`; on a phone after the order panel, so the title and price come first.
  const supplierBox = supplier && <SupplierBox supplier={supplier} />;
  const relatedSearches = [...new Set([product?.category, product?.brand, ...specifications.map((specification) => specification?.value)])];

  return (
    // The breadcrumb sits right below the header, as on the reference site.
    <article className="lg:-mt-6">
      <ProductJsonLd product={product} />
      <HistoryRecorder slug={slug} />
      <Breadcrumb
        items={[
          { label: "All products", href: "/search" },
          { label: product?.category, href: searchHref({ category: product?.category }) },
        ]}
      />

      <PurchaseForm product={product}>
        <div className="grid gap-4 md:grid-cols-2 md:items-start lg:grid-cols-[minmax(0,425fr)_minmax(0,460fr)_minmax(0,283fr)]">
          {/* Two rows at `md`, so the order panel goes below the overview in the right column. The header is sticky from `lg` only. */}
          <div className="flex min-w-0 flex-col gap-4 md:sticky md:top-4 md:row-span-2 lg:top-(--layout-header-height) lg:row-span-1">
            <ProductGallery images={product?.images} slug={slug}>
              <Suspense>
                <WishlistToggle kind="product" slug={slug} className={roundButtonClassName} />
              </Suspense>
            </ProductGallery>
            {supplierBox && <div className="hidden md:block">{supplierBox}</div>}
          </div>
          <ProductOverview product={product} reviews={reviews} attributes={attributes} customization={customization} />
          <OrderPanel product={product} supplier={contact} />
          {supplierBox && <div className="md:hidden">{supplierBox}</div>}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,850fr)_minmax(0,334fr)] lg:items-start">
          <div className="flex min-w-0 flex-col gap-8">
            <ProductCarousel title="More products for your business" products={related} />
            <ProductSections
              sections={[
                ...(customization.length > 0
                  ? [
                      {
                        label: "Service",
                        title: "Service",
                        content: (
                          <ul className="flex flex-col gap-6">
                            {customization.map((option) => (
                              <li key={option}>
                                <Link
                                  href={`/rfq?product=${slug}`}
                                  className="inline-flex items-center gap-1 text-base hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                                >
                                  <Palette aria-hidden="true" className="size-5 text-primary" />
                                  {option} on request
                                  <ChevronRight aria-hidden="true" className="size-4" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ),
                      },
                    ]
                  : []),
                {
                  label: "Attributes",
                  title: "Key attributes",
                  content: (
                    <ProductAttributes product={product} attributes={attributes} customization={customization} supplier={contact} />
                  ),
                },
                {
                  label: "Reviews",
                  title: "Ratings and reviews",
                  content: <ReviewList productReviews={reviews} storeReviews={sanitize(supplier?.reviews, "array")} />,
                },
                ...(supplier
                  ? [
                      {
                        label: "Supplier",
                        title: "About the supplier",
                        content: <KnowSupplier supplier={supplier} moreHref={`#${MORE_FROM_SUPPLIER_ID}`} />,
                      },
                    ]
                  : []),
                {
                  label: "Description",
                  title: "Product description from the supplier",
                  collapsible: true,
                  action: (
                    <Link
                      href="/help/report-a-violation"
                      className="flex shrink-0 items-center gap-2 text-sm underline focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <Flag aria-hidden="true" className="size-5" />
                      Report this product
                    </Link>
                  ),
                  content: (
                    <>
                      <Paragraph className="max-w-prose text-base">{product?.description}</Paragraph>
                      <ul className="mt-6 flex max-w-200 flex-col gap-4">
                        {sanitize(product?.images, "array").map((image) => (
                          <li key={image?.src}>
                            <Image src={image?.src} alt={image?.alt} width={800} height={800} className="w-full bg-media" />
                          </li>
                        ))}
                      </ul>
                    </>
                  ),
                },
              ]}
            />
          </div>
          <div className="hidden lg:block lg:sticky lg:top-(--layout-header-height)">
            <ProductSidePanel
              product={product}
              supplier={contact}
              banner={product?.discountLabel && <SaleBanner discountLabel={product?.discountLabel} />}
            />
          </div>
        </div>

        {/* Below `lg`, where the side panel is hidden: stays at the bottom of the window until the sections end. */}
        <div className="sticky bottom-0 z-sticky -mx-6 mt-4 border-t border-border bg-surface px-3 py-2 lg:hidden">
          <BuyButtons row product={product} supplier={contact} />
        </div>
      </PurchaseForm>

      <div className="mt-10 flex flex-col gap-10">
        <ProductCarousel
          title="You may also need"
          products={related.filter((item) => item?.category !== product?.category)}
        />
        {moreFromSupplier.length > 0 && (
          <section id={MORE_FROM_SUPPLIER_ID} className="scroll-mt-(--layout-header-height)">
            <Title level={2} className="text-xl leading-6.5 font-bold">More products from this supplier</Title>
            <ul className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-7">
              {moreFromSupplier.map((item) => (
                <li key={item?.slug} className="grid *:border-0 *:bg-transparent *:p-0">
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <Title level={2} className="text-xl leading-7 font-bold">Related searches</Title>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {relatedSearches.map((term) => (
              <li key={term}>
                <Link
                  href={searchHref({ q: term })}
                  className="flex h-9 items-center rounded-full bg-muted px-4 text-sm hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {term}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
