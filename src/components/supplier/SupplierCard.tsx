// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import type { Supplier } from "@/types/supplier";

export default function SupplierCard({ supplier }: { supplier: Supplier }) {
  return (
    <li className="grid gap-4 rounded-surface border border-border bg-surface p-4 shadow-surface md:grid-cols-[1fr_2fr]">
      <div className="flex flex-col items-start gap-2">
        <h2 className="text-lg font-semibold text-foreground">
          <Link
            href={`/suppliers/${supplier.slug}`}
            className="underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            {supplier.name}
          </Link>
        </h2>
        <p className="text-sm text-muted-foreground">
          {supplier.years}, {countryName(supplier.country)}
        </p>
        {supplier.capabilities.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            Customization:
            {supplier.capabilities.map((capability) => (
              <Badge key={capability}>{capability}</Badge>
            ))}
          </div>
        )}
        <Link
          href="/rfq"
          className="inline-flex min-h-11 items-center text-sm font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          Request a quote
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {supplier.products.map((product) => (
          <li key={product.slug}>
            <Link
              href={`/products/${product.slug}`}
              className="block text-xs text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Image
                src={product.image}
                alt=""
                width={160}
                height={160}
                className="aspect-square w-full max-w-40 rounded-xs bg-media"
              />
              <span className="mt-2 line-clamp-2">{product.title}</span>
              <span className="mt-1 block text-sm font-semibold">{product.price}</span>
              <span className="block text-muted-foreground">{product.moq}</span>
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
