// coding-standard: maintained
import { Text, TextLink } from "@/components/ui";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";

type PaginationProps = {
  search: ProductSearch;
  page: number;
  pageCount: number;
};

const linkClassName = "inline-flex min-h-11 items-center";

export default function Pagination({ search, page, pageCount }: PaginationProps) {
  if (pageCount === 1) return null;

  return (
    <nav
      aria-label="Result pages"
      className="mt-6 flex items-center justify-center gap-4 text-sm"
    >
      {page > 1 && (
        <TextLink href={searchHref({ ...search, page: page - 1 })} className={linkClassName}>
          Previous
        </TextLink>
      )}
      <Text tone="muted">
        Page {page} of {pageCount}
      </Text>
      {page < pageCount && (
        <TextLink href={searchHref({ ...search, page: page + 1 })} className={linkClassName}>
          Next
        </TextLink>
      )}
    </nav>
  );
}
