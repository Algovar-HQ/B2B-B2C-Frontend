// coding-standard: maintained
import Link from "next/link";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";

type PaginationProps = {
  search: ProductSearch;
  page: number;
  pageCount: number;
};

const linkClassName =
  "inline-flex min-h-11 items-center font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring";

export default function Pagination({ search, page, pageCount }: PaginationProps) {
  if (pageCount === 1) return null;

  return (
    <nav
      aria-label="Result pages"
      className="mt-6 flex items-center justify-center gap-4 text-sm"
    >
      {page > 1 && (
        <Link href={searchHref({ ...search, page: page - 1 })} className={linkClassName}>
          Previous
        </Link>
      )}
      <span className="text-muted-foreground">
        Page {page} of {pageCount}
      </span>
      {page < pageCount && (
        <Link href={searchHref({ ...search, page: page + 1 })} className={linkClassName}>
          Next
        </Link>
      )}
    </nav>
  );
}
