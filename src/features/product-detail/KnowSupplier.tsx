// coding-standard: maintained
import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Rating } from "@/components/common";
import { Badge, Button, Paragraph, Text, Title } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { countryName } from "@/lib/countryName";
import { sanitize } from "@/lib/utils";
import type { Supplier } from "@/types/supplier";

type KnowSupplierProps = {
  supplier: Supplier;
  /** Where the page lists more products of the supplier. */
  moreHref: string;
};

const pillClassName = "h-9 min-h-0 flex-1 rounded-full text-sm font-medium";

/**
 * The supplier on a gray card as the reference site shows it below a product: logo, name, type, years and rating, then
 * a white company overview with six figures, then Company profile and More products. Sample figures until the API exists.
 */
export default function KnowSupplier({ supplier, moreHref }: KnowSupplierProps) {
  const reviews = sanitize(supplier?.reviews, "array");
  const average = reviews.length ? averageRating(reviews) : undefined;
  const figures = [
    { label: "Buyers served", value: String(supplier?.buyersServed) },
    { label: "Online revenue", value: supplier?.revenue },
    { label: "Response time", value: supplier?.responseTime },
    { label: "On-time dispatch rate", value: supplier?.onTimeDispatch },
    { label: "Average dispatch time", value: supplier?.averageDispatch },
    { label: "Store reviews", value: String(reviews.length) },
  ];

  return (
    <div className="rounded-xl bg-muted p-5">
      <div className="flex items-start gap-3">
        <Image
          src={supplier?.logo}
          alt=""
          width={64}
          height={64}
          className="size-16 shrink-0 rounded-md border border-border-strong bg-surface object-contain"
        />
        <div className="min-w-0">
          <Paragraph strong className="flex flex-wrap items-center gap-2">
            <Link href={`/suppliers/${supplier?.slug}`} className="underline focus-visible:outline-2 focus-visible:outline-ring">
              {supplier?.name}
            </Link>
            <Badge variant="outline">Sample data</Badge>
          </Paragraph>
          <Paragraph size="xs" className="mt-1 flex flex-wrap items-center gap-1 leading-4">
            <Text className="font-bold">
              {supplier?.type} · {supplier?.years} here
            </Text>
            {average && (
              <>
                · <Rating value={Number(average)} className="size-3.5" /> {average}
              </>
            )}
          </Paragraph>
          <Paragraph size="xs" className="mt-1 flex items-center gap-1 leading-4">
            <MapPin aria-hidden="true" className="size-3.5" />
            Located in {countryName(supplier?.country)}
          </Paragraph>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-surface p-5">
        <Title level={3} className="text-base leading-6 font-bold">Company overview</Title>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
          {figures.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <Text as="dt" className="text-sm leading-5">{label}</Text>
              <Text as="dd" className="text-xl leading-7 font-semibold">{value}</Text>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button asChild className={`${pillClassName} bg-action-deep text-primary-foreground hover:bg-primary-hover`}>
          <Link href={`/suppliers/${supplier?.slug}`}>Company profile</Link>
        </Button>
        <Button asChild variant="outline" className={`${pillClassName} border-foreground`}>
          <Link href={moreHref}>More products</Link>
        </Button>
      </div>
    </div>
  );
}
