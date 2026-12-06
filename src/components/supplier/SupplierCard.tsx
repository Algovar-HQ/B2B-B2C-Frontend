// coding-standard: maintained
import { ScanSearch } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { HoverGallery } from "@/components/common";
import CountryFlag from "@/components/common/CountryFlag";
import WishlistToggle from "@/components/product/WishlistToggle";
import { Badge, Button, Paragraph, Text, Title } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { formatQuantity } from "@/lib/formatQuantity";
import { searchHref } from "@/lib/searchHref";
import { sanitize } from "@/lib/utils";
import type { Supplier } from "@/types/supplier";
import ChatButton from "./ChatButton";
import VerifiedMark from "./VerifiedMark";

const PRODUCTS_SHOWN = 3;
const roundButtonClassName = "h-10 font-bold";

/**
 * Supplier with its figures, three products and its factory pictures, after the factory cards of the reference site:
 * save, Chat now and Contact us at the top right.
 */
export default function SupplierCard({ supplier }: { supplier: Supplier }) {
  const products = sanitize(supplier?.products, "array");
  const reviews = sanitize(supplier?.reviews, "array");
  const customization = sanitize(supplier?.capabilities, "array");
  const certificates = [
    ...new Set(products.flatMap((product) => sanitize(product?.certificates, "array").map((certificate) => certificate?.name))),
  ];
  const facts = [supplier?.years, supplier?.staff, supplier?.area, supplier?.revenue].filter(Boolean).join(" · ");
  const capabilities = [
    `Answers within ${supplier?.responseTime}`,
    `${supplier?.onTimeDispatch} on-time dispatch`,
    ...(customization.length ? [`Customization: ${customization.join(", ")}`] : []),
  ];

  return (
    <li className="rounded-xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
        <Image
          src={supplier?.logo}
          alt=""
          width={50}
          height={50}
          className="size-12.5 shrink-0 rounded-md border border-border bg-surface object-contain"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Title level={4} as="h2" className="leading-5.5 font-bold">
              <Link href={`/suppliers/${supplier?.slug}`} className="underline focus-visible:outline-2 focus-visible:outline-ring">
                {supplier?.name}
              </Link>
            </Title>
            <Text size="xs" className="flex items-center gap-1">
              {supplier?.region},
              <CountryFlag code={supplier?.country} className="h-3 w-4.5" />
              {supplier?.country}
            </Text>
            <Badge variant="outline">Sample data</Badge>
          </div>
          <Paragraph className="mt-2 flex flex-wrap items-center gap-x-1.5 leading-4.5">
            {supplier?.verified && <VerifiedMark />}
            {supplier?.type} · {facts}
          </Paragraph>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Suspense>
            <WishlistToggle
              kind="supplier"
              slug={supplier?.slug}
              className="size-8 min-h-0 border-0 text-border-strong hover:bg-transparent [&_svg]:fill-current"
            />
          </Suspense>
          <ChatButton pill name={supplier?.name} responseTime={supplier?.responseTime} className={roundButtonClassName} />
          <Button asChild variant="outline" className={`${roundButtonClassName} rounded-full border-foreground px-4`}>
            <Link href="/account/messages" target="_blank">
              Contact us
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_31.5rem_20rem]">
        <div className="text-sm">
          <Title level={5} as="h3" className="leading-6 font-normal">Rating and reviews</Title>
          <Paragraph className="mt-2.5 leading-5.25">
            {reviews.length ? <strong>{averageRating(reviews)}</strong> : <strong>0</strong>}/5 (
            <Link href={`/suppliers/${supplier?.slug}`} className="underline focus-visible:outline-2 focus-visible:outline-ring">
              {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </Link>
            )
          </Paragraph>
          <Title level={5} as="h3" className="mt-6.5 leading-6 font-normal">Factory capabilities</Title>
          <ul className="mt-2 flex flex-col gap-1 leading-5.25 font-bold">
            {capabilities.map((capability) => (
              <li key={capability}>· {capability}</li>
            ))}
          </ul>
          {certificates.length > 0 && (
            <Paragraph className="mt-4 leading-5.25">
              Certifications: <strong>{certificates.join(", ")}</strong>
            </Paragraph>
          )}
        </div>

        <ul className="grid grid-cols-3 gap-3">
          {products.slice(0, PRODUCTS_SHOWN).map((product) => (
            <li key={product?.slug} className="relative">
              <Link href={`/products/${product?.slug}`} className="block focus-visible:outline-2 focus-visible:outline-ring">
                <Image
                  src={product?.image}
                  alt={product?.imageAlt}
                  width={160}
                  height={160}
                  className="aspect-square w-full rounded-xl bg-media object-cover"
                />
                <Text strong className="mt-3 block text-base leading-6 max-lg:text-sm">{product?.price}</Text>
                <Text className="block leading-5.25 max-lg:text-xs max-lg:leading-4">Min. order: {formatQuantity(product?.minOrder, product?.unit)}</Text>
              </Link>
              {/* Over the picture only: the frame lets clicks through to the product. */}
              <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square">
                <Link
                  href={searchHref({ category: product?.category })}
                  aria-label={`Find similar to ${product?.title}`}
                  className="pointer-events-auto absolute bottom-1 left-1 flex size-9 items-center justify-center rounded-full bg-surface hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <ScanSearch aria-hidden="true" className="size-5" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <HoverGallery
          images={sanitize(supplier?.factoryImages, "array")}
          text={{ previous: "Previous picture", next: "Next picture" }}
          counter
          className="aspect-[4/3] rounded-xl"
          sizes="(max-width: 1024px) 100vw, 320px"
        />
      </div>
    </li>
  );
}
