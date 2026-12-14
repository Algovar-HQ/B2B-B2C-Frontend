// coding-standard: maintained
import Link from "next/link";
import CountryFlag from "@/components/common/CountryFlag";
import { Paragraph, Text } from "@/components/ui";
import type { ResultProduct } from "@/types/product";

type ResultSupplierProps = { supplier: NonNullable<ResultProduct["supplier"]>; country?: string };

/** Supplier of a product in the results: its name, then its years, country and rating. */
export default function ResultSupplier({ supplier, country }: ResultSupplierProps) {
  return (
    <>
      <Link
        href={`/suppliers/${supplier?.slug}`}
        className="relative z-10 mt-0.5 truncate text-xs leading-4 text-subtle underline hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
      >
        {supplier?.name}
      </Link>
      <Paragraph size="xs" tone="subtle" className="mt-0.5 flex flex-wrap items-center gap-x-1.5 leading-4">
        <span className="whitespace-nowrap">{supplier?.years}</span>
        {country && <CountryFlag code={country} className="h-2.75 w-4" />}
        {country}
        {supplier?.rating !== undefined && (
          <>
            <Text className="text-foreground">{supplier?.rating?.toFixed(1)}/5.0</Text>({supplier?.reviewCount})
          </>
        )}
      </Paragraph>
    </>
  );
}
