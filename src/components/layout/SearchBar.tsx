// coding-standard: maintained
import { Camera, FileText, Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { Fragment } from "react";
import { Tooltip } from "@/components/common";
import { Button } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import SearchInput from "./SearchInput";

const tools = [
  { label: "Image Search", href: "/image-search", Icon: Camera },
  { label: "Search with File", href: "/file-search", Icon: FileText },
];

/** `compact` is the one-line version in the header bar, with the tools as icons. */
export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const { placeholder, buttonLabel } = siteData.search;

  return (
    <Form action="/search" role="search" className={cn("w-full", !compact && "mx-auto max-w-240")}>
      {/* The gradient shows as the border around the white box. */}
      <div className={cn("rounded-search bg-(image:--surface-search)", compact ? "p-px" : "p-0.5")}>
        <div
          className={cn(
            "relative bg-surface",
            compact
              ? "flex items-center gap-2 rounded-[calc(var(--radius-search)-1px)] py-1 pr-1"
              : "rounded-[calc(var(--radius-search)-2px)] p-4",
          )}
        >
          <SearchInput
            placeholder={placeholder}
            className={cn("leading-5.5", compact ? "h-8 pr-4 pl-5" : "block h-5.5 px-0")}
          />
          <div className={cn("flex items-center", compact ? "gap-2" : "mt-1 h-14 flex-wrap justify-between gap-3")}>
            <div className={cn("flex items-center text-foreground", compact ? "gap-2" : "flex-wrap gap-3 text-sm font-medium")}>
              {tools.map(({ label, href, Icon }, index) => {
                const link = (
                  <Link
                    href={href}
                    className={cn(
                      "inline-flex items-center hover:underline focus-visible:outline-2 focus-visible:outline-ring",
                      compact ? "hidden sm:inline-flex lg:hidden xl:inline-flex" : "min-h-11 gap-2",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                    <span className={cn(compact && "sr-only")}>{label}</span>
                  </Link>
                );
                return compact ? (
                  <Tooltip key={href} content={label}>
                    {link}
                  </Tooltip>
                ) : (
                  <Fragment key={href}>
                    {index > 0 && <span aria-hidden="true" className="h-4 w-px bg-border-strong" />}
                    {link}
                  </Fragment>
                );
              })}
            </div>
            <Button
              type="submit"
              variant="search"
              className={cn("py-0", compact ? "min-h-8 px-4" : "min-h-11 px-6 text-base")}
            >
              <Search aria-hidden="true" className={compact ? "size-4" : "size-5"} />
              {buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </Form>
  );
}
