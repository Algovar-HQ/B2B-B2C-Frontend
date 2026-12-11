// coding-standard: maintained
"use client";

import { FileSearch, ScanSearch } from "lucide-react";
import { Fragment, useState } from "react";
import { Tooltip } from "@/components/common";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { cn } from "@/lib/utils";
import SearchUploadPanel from "./SearchUploadPanel";

const tools = [
  { kind: "image", label: "Image Search", Icon: ScanSearch, className: "" },
  // The worldwide page searches by picture only, as the reference site does.
  { kind: "document", label: "Search with File", Icon: FileSearch, className: "[:root:has(#worldwide-guide)_&]:hidden" },
] as const;

type Kind = (typeof tools)[number]["kind"];

/**
 * Image Search and Search with File: each opens its upload panel below the search box.
 * In the header bar they are icons with their names on hover, named in full while its box is open (`group/search` focused).
 * In the large search they are icons on a phone, so they share a line with the Search button.
 */
export default function SearchTools({ compact = false }: { compact?: boolean }) {
  const [openKind, setOpenKind] = useState<Kind | null>(null);

  return (
    <>
      <div
        className={cn(
          "flex items-center text-foreground",
          compact ? "gap-2 group-focus-within/search:gap-3 group-focus-within/search:text-sm" : "gap-1 text-sm font-medium sm:-ml-1 sm:flex-wrap sm:gap-2",
        )}
      >
        {tools.map(({ kind, label, Icon, className }, index) => {
          const trigger = (
            <OverlayTrigger
              data-search-tool=""
              aria-expanded={openKind === kind}
              onClick={() => setOpenKind((open) => (open === kind ? null : kind))}
              className={cn(
                "gap-2 font-medium text-foreground transition-colors duration-fast ease-standard",
                compact
                  ? "hidden min-h-0 min-w-0 sm:inline-flex lg:hidden xl:inline-flex group-focus-within/search:inline-flex"
                  : "max-sm:min-w-11 max-sm:justify-center max-sm:px-0 rounded-full sm:px-3 sm:hover:bg-muted sm:hover:no-underline",
                className,
              )}
            >
              <Icon aria-hidden="true" className="size-5 shrink-0" />
              <span className={cn(compact ? "sr-only group-focus-within/search:not-sr-only" : "max-sm:sr-only")}>{label}</span>
            </OverlayTrigger>
          );
          return (
            <Fragment key={kind}>
              {/* On a phone the tools are icons, without the line between them. */}
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={cn("h-4 w-px bg-border-strong max-sm:hidden", compact && "hidden group-focus-within/search:block", className)}
                />
              )}
              {compact ? <Tooltip content={label}>{trigger}</Tooltip> : trigger}
            </Fragment>
          );
        })}
      </div>
      {openKind && <SearchUploadPanel kind={openKind} onClose={() => setOpenKind(null)} />}
    </>
  );
}
