// coding-standard: maintained
import { LinkTabs } from "@/components/common";
import type { ProductSearch } from "@/lib/schemas/productSearch";
import { searchHref } from "@/lib/searchHref";

const options: { value: ProductSearch["sort"]; label: string }[] = [
  { value: "best", label: "Best match" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
  { value: "moq", label: "Lowest MOQ" },
];

export default function SortLinks({ search }: { search: ProductSearch }) {
  return (
    <LinkTabs
      label="Sort products"
      items={options.map((option) => ({
        label: option.label,
        href: searchHref({ ...search, sort: option.value, page: 1 }),
        active: option.value === search.sort,
      }))}
    />
  );
}
