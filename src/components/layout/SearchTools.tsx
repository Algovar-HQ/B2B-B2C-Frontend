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

/** Image Search and Search with File: each opens its upload panel below the search box. */
export default function SearchTools({ compact = false }: { compact?: boolean }) {
  const [openKind, setOpenKind] = useState<Kind | null>(null);

  return (
    <>
      <div className={cn("flex items-center text-foreground", compact ? "gap-2" : "flex-wrap gap-3 text-sm font-medium")}>
        {tools.map(({ kind, label, Icon, className }, index) => {
          const trigger = (
            <OverlayTrigger
              data-search-tool=""
              aria-expanded={openKind === kind}
              onClick={() => setOpenKind((open) => (open === kind ? null : kind))}
              icon={compact ? <Icon aria-hidden="true" className="size-6" /> : undefined}
              className={cn(
                "gap-2 font-medium text-foreground",
                compact && "hidden min-h-0 min-w-0 sm:inline-flex lg:hidden xl:inline-flex",
                className,
              )}
            >
              {compact ? (
                label
              ) : (
                <>
                  <Icon aria-hidden="true" className="size-6" />
                  {label}
                </>
              )}
            </OverlayTrigger>
          );
          return compact ? (
            <Tooltip key={kind} content={label}>
              {trigger}
            </Tooltip>
          ) : (
            <Fragment key={kind}>
              {index > 0 && <span aria-hidden="true" className={cn("h-4 w-px bg-border-strong", className)} />}
              {trigger}
            </Fragment>
          );
        })}
      </div>
      {openKind && <SearchUploadPanel kind={openKind} onClose={() => setOpenKind(null)} />}
    </>
  );
}
