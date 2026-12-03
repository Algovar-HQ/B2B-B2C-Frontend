// coding-standard: maintained
import { Camera, FileText } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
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
    <Form action="/search" role="search" className={cn("w-full", !compact && "mx-auto max-w-3xl")}>
      <div
        className={cn(
          "relative rounded-xl border-2 border-primary bg-surface",
          compact ? "flex items-center gap-1 p-0.5" : "p-3",
        )}
      >
        <SearchInput placeholder={placeholder} className={cn(compact && "px-3 text-sm")} />
        <div
          className={cn(
            "flex items-center",
            compact ? "gap-1" : "mt-2 flex-wrap justify-between gap-3",
          )}
        >
          <div className={cn("flex text-xs text-foreground", !compact && "flex-wrap gap-x-4")}>
            {tools.map(({ label, href, Icon }) => {
              const link = (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "inline-flex items-center gap-1 hover:underline focus-visible:outline-2 focus-visible:outline-ring",
                    compact ? "hidden size-10 justify-center sm:inline-flex lg:hidden xl:inline-flex" : "min-h-11",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  <span className={cn(compact && "sr-only")}>{label}</span>
                </Link>
              );
              return compact ? (
                <Tooltip key={href} content={label}>
                  {link}
                </Tooltip>
              ) : (
                link
              );
            })}
          </div>
          <Button type="submit">{buttonLabel}</Button>
        </div>
      </div>
    </Form>
  );
}
