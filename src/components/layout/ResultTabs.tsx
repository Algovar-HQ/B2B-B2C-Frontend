// coding-standard: maintained
"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { productSearchSchema, type ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref } from "@/lib/searchHref";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useImageSearchStore } from "@/stores/imageSearch.store";

const tabs: { value: ProductSearch["tab"]; label: string }[] = [
  { value: "products", label: "Products" },
  { value: "suppliers", label: "Suppliers" },
  { value: "worldwide", label: "Worldwide" },
];

const tabClassName = "relative flex h-10.5 shrink-0 text-xl leading-6.5";

/**
 * Second row of the header on `/search` and on the results of a picture, in place of the links: the same words in AI Mode
 * or in the other result tabs. The results of a picture are products.
 * The open tab is not a link. Wrap in `<Suspense>`: it reads the URL.
 */
export default function ResultTabs() {
  const params = useSearchParams();
  const pathname = usePathname();
  const hasImage = useImageSearchStore((state) => !!state.image);
  if (pathname !== "/search" && !(pathname === "/image-search" && hasImage)) return null;
  const { q, tab } = productSearchSchema.pick({ q: true, tab: true }).parse(Object.fromEntries(params));

  return (
    <nav
      id="result-tabs"
      aria-label="Search in"
      className="mx-auto flex h-14 max-w-page items-end gap-8 overflow-x-auto px-6 scrollbar-none sm:gap-15 lg:px-10"
    >
      <Link
        href={q ? `/ai-mode?q=${encodeURIComponent(q)}` : "/ai-mode"}
        className={cn(tabClassName, "font-medium text-subtle hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring")}
      >
        {siteData.tabs[0]?.label}
      </Link>
      {tabs.map(({ value, label }) =>
        value === tab ? (
          <span
            key={value}
            aria-current="page"
            className={cn(tabClassName, "font-semibold text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:rounded-full after:bg-foreground")}
          >
            {label}
          </span>
        ) : (
          <Link
            key={value}
            href={searchHref({ q, tab: value })}
            className={cn(tabClassName, "font-medium text-subtle hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring")}
          >
            {label}
          </Link>
        ),
      )}
    </nav>
  );
}
