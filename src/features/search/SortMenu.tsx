// coding-standard: maintained
import { DropdownMenu } from "@/components/common";
import type { ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";

const options: { value: ProductSearch["sort"]; label: string }[] = [
  { value: "best", label: "Best match" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
  { value: "moq", label: "Lowest MOQ" },
];

export default function SortMenu({ search }: { search: ProductSearch }) {
  const selected = options.find((option) => option.value === search.sort);

  return (
    <DropdownMenu
      triggerLabel={`Sort by: ${selected?.label}`}
      items={options.map((option) => ({
        label: option.label,
        href: searchHref({ ...search, sort: option.value, page: 1 }),
        selected: option.value === search.sort,
      }))}
    />
  );
}
