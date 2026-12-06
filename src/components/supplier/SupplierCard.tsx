// coding-standard: maintained
import * as flags from "country-flag-icons/react/3x2";
import { BadgeCheck, ScanSearch } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { HoverGallery } from "@/components/common";
import WishlistToggle from "@/components/product/WishlistToggle";
import { Badge, Button, Paragraph, Text, Title } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { formatQuantity } from "@/lib/formatQuantity";
import { searchHref } from "@/lib/searchHref";
import type { Supplier } from "@/types/supplier";
import ChatButton from "./ChatButton";

const PRODUCTS_SHOWN = 3;
const roundButtonClassName = "h-10 font-bold";

/**
 * Supplier with its figures, three products and its factory pictures, after the factory cards of the reference site:
 * save, Chat now and Contact us at the top right.
 */
export default function SupplierCard({ supplier }: { supplier: Supplier }) {
  // Rendered on the server, so the browser never loads the other flags.
  const Flag = flags[supplier.country as keyof typeof flags];
  const certificates = [
    ...new Set(supplier.products.flatMap((product) => product.certificates.map(({ name }) => name))),
  ];
  const facts = [supplier.years, supplier.staff, supplier.area, supplier.revenue].filter(Boolean).join(" · ");
  const capabilities = [
    `Answers within ${supplier.responseTime}`,
    `${supplier.onTimeDispatch} on-time dispatch`,
    ...(supplier.capabilities.length ? [`Customization: ${supplier.capabilities.join(", ")}`] : []),
  ];

  return (
    <li className="rounded-xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
        <Image
          src={supplier.logo}
          alt=""
          width={50}
          height={50}
          className="size-12.5 shrink-0 rounded-md border border-border bg-surface object-contain"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Title level={4} as="h2" className="leading-5.5 font-bold">
              <Link href={`/suppliers/${supplier.slug}`} className="underline focus-visible:outline-2 focus-visible:outline-ring">
                {supplier.name}
              </Link>
            </Title>
            <Text size="xs" className="flex items-center gap-1">
              {supplier.region},
              {Flag && <Flag aria-hidden="true" className="h-3 w-4.5" />}
              {supplier.country}
            </Text>
            <Badge variant="outline">Sample data</Badge>
          </div>
          <Paragraph className="mt-2 flex flex-wrap items-center gap-x-1.5 leading-4.5">
            {supplier.verified && (
              <Text strong className="inline-flex items-center gap-0.5 italic">
                <BadgeCheck aria-hidden="true" className="size-4 text-primary" />
                Verified
              </Text>
            )}
            {supplier.type} · {facts}
          </Paragraph>
        </div>
        <div className="flex items-center gap-4">
          <Suspense>
            <WishlistToggle
              kind="supplier"
              slug={supplier.slug}
              className="size-8 min-h-0 border-0 text-border-strong hover:bg-transparent [&_svg]:fill-current"
            />
          </Suspense>
          <ChatButton pill name={supplier.name} responseTime={supplier.responseTime} className={roundButtonClassName} />
          <Button asChild variant="outline" className={`${roundButtonClassName} rounded-full border-foreground px-4`}>
            <Link href="/account/messages" target="_blank">
              Contact us
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_31.5rem_20rem]">
        <div className="text-sm">
          <Title level={5} as="h3" className="leading-6 font-normal">Rating and reviews</Title>
          <Paragraph className="mt-2.5 leading-5.25">
            {supplier.reviews.length ? <strong>{averageRating(supplier.reviews)}</strong> : <strong>0</strong>}/5 (
            <Link href={`/suppliers/${supplier.slug}`} className="underline focus-visible:outline-2 focus-visible:outline-ring">
              {supplier.reviews.length} {supplier.reviews.length === 1 ? "review" : "reviews"}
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
          {supplier.products.slice(0, PRODUCTS_SHOWN).map((product) => (
            <li key={product.slug} className="relative">
              <Link href={`/products/${product.slug}`} className="block focus-visible:outline-2 focus-visible:outline-ring">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  width={160}
                  height={160}
                  className="aspect-square w-full rounded-xl bg-media object-cover"
                />
                <Text strong className="mt-3 block text-base leading-6">{product.price}</Text>
                <Text className="block leading-5.25">Min. order: {formatQuantity(product.minOrder, product.unit)}</Text>
              </Link>
              {/* Over the picture only: the frame lets clicks through to the product. */}
              <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square">
                <Link
                  href={searchHref({ category: product.category })}
                  aria-label={`Find similar to ${product.title}`}
                  className="pointer-events-auto absolute bottom-1 left-1 flex size-9 items-center justify-center rounded-full bg-surface hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <ScanSearch aria-hidden="true" className="size-5" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <HoverGallery
          images={supplier.factoryImages}
          text={{ previous: "Previous picture", next: "Next picture" }}
          counter
          className="aspect-[4/3] rounded-xl"
          sizes="(max-width: 1024px) 100vw, 320px"
        />
      </div>
    </li>
  );
}
