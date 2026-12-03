// coding-standard: maintained
import { Building2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { averageRating } from "@/lib/averageRating";
import { countryName } from "@/lib/countryName";
import type { Supplier } from "@/types/supplier";

type SupplierBoxProps = {
  supplier: Supplier;
  /** Shows all figures instead of the four most important ones. */
  detailed?: boolean;
};

/** Who sells the product, with sample figures until the API exists. */
export default function SupplierBox({ supplier, detailed = false }: SupplierBoxProps) {
  const { slug, name, type, country, years, reviews } = supplier;
  const facts = [
    { label: "Online revenue", value: supplier.revenue },
    { label: "Response time", value: supplier.responseTime },
    { label: "On-time dispatch rate", value: supplier.onTimeDispatch },
    {
      label: "Store rating",
      value: reviews.length > 0 ? `${averageRating(reviews)}/5 (${reviews.length})` : "No reviews",
    },
    { label: "Average dispatch time", value: supplier.averageDispatch },
    { label: "Buyers served", value: String(supplier.buyersServed) },
  ];

  return (
    <div className="rounded-surface bg-surface-muted p-4 text-sm text-foreground">
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-surface">
          <Building2 aria-hidden="true" className="size-5 text-primary" />
        </span>
        <div className="min-w-0 flex-1">
          <Link
            href={`/suppliers/${slug}`}
            className="font-semibold underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            {name}
          </Link>
          <p className="text-xs text-muted-foreground">
            {countryName(country)}, {years}, {type}
          </p>
        </div>
        <Badge variant="outline">Sample data</Badge>
      </div>
      <dl
        className={
          detailed
            ? "mt-3 grid grid-cols-2 gap-4 rounded-control bg-surface p-4 sm:grid-cols-3"
            : "mt-3 grid grid-cols-2 gap-4 rounded-control bg-surface p-3"
        }
      >
        {facts.slice(0, detailed ? undefined : 4).map(({ label, value }) => (
          <div key={label} className="flex min-w-0 flex-col-reverse justify-end">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
