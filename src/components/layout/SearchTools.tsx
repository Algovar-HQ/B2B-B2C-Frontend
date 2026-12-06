// coding-standard: maintained
"use client";

import { Fragment, useState } from "react";
import { Tooltip } from "@/components/common";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { cn } from "@/lib/utils";
import { FileSearchIcon, ImageSearchIcon } from "./searchIcons";
import SearchUploadPanel from "./SearchUploadPanel";

const tools = [
  { kind: "image", label: "Image Search", Icon: ImageSearchIcon, className: "" },
  // The worldwide page searches by picture only, as the reference site does.
  { kind: "document", label: "Search with File", Icon: FileSearchIcon, className: "[:root:has(#worldwide-guide)_&]:hidden" },
] as const;

type Kind = (typeof tools)[number]["kind"];

/**
 * Image Search and Search with File: each opens its upload panel below the search box.
 * In the header bar they are icons with their names on hover, named in full while its box is open (`group/search` focused).
 */
export default function SearchTools({ compact = false }: { compact?: boolean }) {
  const [openKind, setOpenKind] = useState<Kind | null>(null);

  return (
    <>
      <div
        className={cn(
          "flex items-center text-foreground",
          compact ? "gap-2 group-focus-within/search:gap-3 group-focus-within/search:text-sm" : "flex-wrap gap-3 text-sm font-medium",
        )}
      >
        {tools.map(({ kind, label, Icon, className }, index) => {
          const trigger = (
            <OverlayTrigger
              data-search-tool=""
              aria-expanded={openKind === kind}
              onClick={() => setOpenKind((open) => (open === kind ? null : kind))}
              className={cn(
                "gap-2 font-medium text-foreground",
                compact && "hidden min-h-0 min-w-0 sm:inline-flex lg:hidden xl:inline-flex group-focus-within/search:inline-flex",
                className,
              )}
            >
              <Icon aria-hidden="true" className="size-6" />
              <span className={cn(compact && "sr-only group-focus-within/search:not-sr-only")}>{label}</span>
            </OverlayTrigger>
          );
          return (
            <Fragment key={kind}>
              {/* On a phone the tools take a line each, without the line between them. */}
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
