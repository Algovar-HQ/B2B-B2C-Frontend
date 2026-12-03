// coding-standard: maintained
import Link from "next/link";
import type { ProductSearch } from "@/lib/schemas/productSearch";
import { searchHref } from "@/lib/searchHref";
import { cn } from "@/lib/utils";

const options: { value: ProductSearch["sort"]; label: string }[] = [
  { value: "best", label: "Best match" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
  { value: "moq", label: "Lowest MOQ" },
];

export default function SortLinks({ search }: { search: ProductSearch }) {
  return (
    <nav aria-label="Sort products" className="flex flex-wrap gap-x-4 text-sm">
      {options.map((option) => (
        <Link
          key={option.value}
          href={searchHref({ ...search, sort: option.value, page: 1 })}
          aria-current={option.value === search.sort ? "true" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center hover:underline focus-visible:outline-2 focus-visible:outline-ring",
            option.value === search.sort
              ? "font-semibold text-primary underline"
              : "text-foreground",
          )}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
}
