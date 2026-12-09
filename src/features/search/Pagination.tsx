// coding-standard: maintained
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";
import { cn } from "@/lib/utils";
import type { SearchText } from "@/types/searchText";

type PaginationProps = {
  search: ProductSearch;
  page: number;
  pageCount: number;
  text: SearchText["pages"];
  /** Page of the results. */
  path?: string;
};

/** Most page numbers shown at once. */
const WINDOW = 5;
const circleClassName =
  "inline-flex size-9 items-center justify-center rounded-full text-sm focus-visible:outline-2 focus-visible:outline-ring";
const arrowClassName = cn(circleClassName, "border border-border-strong");

/** Round arrows around the numbers of the pages near the current one, which is dark. */
export default function Pagination({ search, page, pageCount, text, path }: PaginationProps) {
  if (pageCount === 1) return null;
  const first = Math.max(1, Math.min(page - Math.floor(WINDOW / 2), pageCount - WINDOW + 1));
  const pages = Array.from({ length: Math.min(WINDOW, pageCount) }, (_, index) => first + index);

  return (
    <nav aria-label={text.label} className="mt-10 flex items-center justify-center gap-4">
      {page > 1 ? (
        <Link href={searchHref({ ...search, page: page - 1 }, path)} aria-label={text.previous} className={cn(arrowClassName, "hover:bg-muted")}>
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(arrowClassName, "border-border text-subtle")}>
          <ChevronLeft className="size-5" />
        </span>
      )}
      {pages.map((number) =>
        number === page ? (
          <span key={number} aria-current="page" className={cn(circleClassName, "bg-foreground font-medium text-background")}>
            {number}
          </span>
        ) : (
          <Link key={number} href={searchHref({ ...search, page: number }, path)} className={cn(circleClassName, "hover:bg-muted")}>
            {number}
          </Link>
        ),
      )}
      {page < pageCount ? (
        <Link href={searchHref({ ...search, page: page + 1 }, path)} aria-label={text.next} className={cn(arrowClassName, "hover:bg-muted")}>
          <ChevronRight aria-hidden="true" className="size-5" />
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(arrowClassName, "border-border text-subtle")}>
          <ChevronRight className="size-5" />
        </span>
      )}
    </nav>
  );
}
