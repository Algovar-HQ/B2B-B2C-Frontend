// coding-standard: maintained
import Form from "next/form";
import { Button } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SearchSparkIcon } from "./searchIcons";
import SearchInput from "./SearchInput";
import SearchTools from "./SearchTools";

/** `compact` is the one-line version in the header bar, with the tools as icons. */
export default function SearchBar({ compact = false }: { compact?: boolean }) {
  return (
    <Form action="/search" role="search" className={cn("w-full", !compact && "mx-auto max-w-240")}>
      {/* The gradient shows as the border around the white box. */}
      <div className={cn("rounded-search bg-(image:--surface-search)", compact ? "p-px" : "p-0.5")}>
        <div
          className={cn(
            "relative bg-surface focus-within:shadow-search",
            compact
              ? "flex items-center gap-2 rounded-[calc(var(--radius-search)-1px)] py-1 pr-1"
              : "rounded-[calc(var(--radius-search)-2px)] p-4",
          )}
        >
          <SearchInput compact={compact} />
          <div className={cn("flex items-center", compact ? "gap-2" : "mt-4 min-h-11 flex-wrap justify-between gap-3")}>
            <SearchTools compact={compact} />
            <Button
              type="submit"
              variant="search"
              className={cn("py-0", compact ? "min-h-8 px-4" : "min-h-11 px-6 text-base")}
            >
              <SearchSparkIcon aria-hidden="true" className={compact ? "size-4" : "size-5"} />
              {siteData.search.buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </Form>
  );
}
