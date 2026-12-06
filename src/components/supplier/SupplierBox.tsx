// coding-standard: maintained
import { ChevronRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CountryFlag from "@/components/common/CountryFlag";
import { Badge, Paragraph, Text } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { cn, sanitize } from "@/lib/utils";
import type { Supplier } from "@/types/supplier";

type SupplierBoxProps = {
  supplier: Supplier;
  /** Shows all figures instead of the four most important ones, and no supplier check. */
  detailed?: boolean;
};

/**
 * Who sells the product, as the reference site shows it next to a product: logo, name, country and years, four figures
 * in a row and a supplier check with AI Mode. Sample figures until the API exists.
 */
export default function SupplierBox({ supplier, detailed = false }: SupplierBoxProps) {
  const reviews = sanitize(supplier?.reviews, "array");
  const facts = [
    { label: "Online revenue", value: supplier?.revenue },
    { label: "Response time", value: supplier?.responseTime },
    { label: "On-time dispatch rate", value: supplier?.onTimeDispatch },
    {
      label: "Store rating",
      value: reviews.length > 0 ? `${averageRating(reviews)}/5 (${reviews.length})` : "No reviews",
    },
    { label: "Average dispatch time", value: supplier?.averageDispatch },
    { label: "Buyers served", value: String(supplier?.buyersServed) },
  ];

  return (
    <div className="rounded-xl bg-surface-muted p-3 text-foreground">
      <div className="flex items-start gap-3">
        <Image
          src={supplier?.logo}
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-md border border-border bg-surface object-contain"
        />
        <div className="min-w-0 flex-1">
          <Text strong className="text-sm leading-4.5">
            <Link
              href={`/suppliers/${supplier?.slug}`}
              className="underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {supplier?.name}
            </Link>
          </Text>
          <Paragraph size="xs" className="mt-1 flex flex-wrap items-center gap-1 leading-4">
            <CountryFlag code={supplier?.country} className="h-3 w-4.5" />
            {supplier?.country} · {supplier?.years} · {supplier?.type}
          </Paragraph>
        </div>
        <Badge variant="outline">Sample data</Badge>
      </div>
      <dl
        className={cn(
          "mt-3 grid gap-3 rounded-xl bg-surface/80 p-3",
          detailed ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-4",
        )}
      >
        {facts.slice(0, detailed ? undefined : 4).map(({ label, value }) => (
          <div key={label} className="flex min-w-0 flex-col-reverse justify-end">
            <Text as="dt" size="xs" className="leading-4">{label}</Text>
            <Text as="dd" size="xs" className="leading-4.5 font-bold">{value}</Text>
          </div>
        ))}
      </dl>
      {!detailed && (
        <Link
          href={`/ai-mode?q=${encodeURIComponent(`Check the supplier ${supplier?.name}`)}`}
          className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-surface/80 px-3 py-2.5 text-xs leading-4 font-semibold focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span className="flex items-center gap-1 text-offer-foreground">
            <Sparkles aria-hidden="true" className="size-4 fill-current" />
            Supplier check
          </span>
          <span className="flex items-center gap-0.5 text-subtle">
            Ask AI Mode
            <ChevronRight aria-hidden="true" className="size-3.5" />
          </span>
        </Link>
      )}
    </div>
  );
}
