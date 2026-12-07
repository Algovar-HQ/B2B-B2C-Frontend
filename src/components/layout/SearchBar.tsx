// coding-standard: maintained
import { Search } from "lucide-react";
import Form from "next/form";
import { Button } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SearchSparkIcon } from "./searchIcons";
import SearchInput from "./SearchInput";
import SearchTools from "./SearchTools";

/**
 * `compact` is the one-line version in the header bar, with the tools as icons. While it has the focus its box opens over
 * the page in the layout of the large one (`group/search`), as on the reference site. `plain` is the look of the cart page there:
 * a gray border and a solid orange button.
 */
export default function SearchBar({ compact = false, plain = false }: { compact?: boolean; plain?: boolean }) {
  return (
    <Form action="/search" role="search" className={cn("w-full", compact ? "group/search relative h-10.5" : "mx-auto max-w-240")}>
      {/* The gradient shows as the border around the white box. */}
      <div
        className={cn(
          "rounded-search",
          plain ? "bg-border-strong" : "bg-(image:--surface-search)",
          compact ? "absolute inset-x-0 top-0 z-dropdown p-px focus-within:p-0.5" : "p-0.5",
        )}
      >
        <div
          className={cn(
            "relative bg-surface focus-within:shadow-search",
            compact
              ? "flex items-center gap-2 rounded-[calc(var(--radius-search)-1px)] py-1 pr-1 focus-within:block focus-within:rounded-[calc(var(--radius-search)-2px)] focus-within:p-4"
              : "rounded-[calc(var(--radius-search)-2px)] p-4",
          )}
        >
          <SearchInput compact={compact} />
          <div
            className={cn(
              "flex items-center",
              compact
                ? "gap-2 group-focus-within/search:mt-2.5 group-focus-within/search:min-h-11 group-focus-within/search:flex-wrap group-focus-within/search:justify-between group-focus-within/search:gap-3"
                : "mt-4 min-h-11 flex-wrap justify-between gap-3",
            )}
          >
            <SearchTools compact={compact} />
            <Button
              type="submit"
              variant={plain ? "cta" : "search"}
              className={cn(
                "py-0",
                plain && "font-medium",
                compact
                  ? "min-h-8 px-4 group-focus-within/search:min-h-11 group-focus-within/search:px-6 group-focus-within/search:text-base"
                  : "min-h-11 px-6 text-base",
              )}
            >
              {plain ? (
                <Search aria-hidden="true" className="size-4 group-focus-within/search:size-5" />
              ) : (
                <SearchSparkIcon aria-hidden="true" className={compact ? "size-4 group-focus-within/search:size-5" : "size-5"} />
              )}
              {siteData.search.buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </Form>
  );
}
