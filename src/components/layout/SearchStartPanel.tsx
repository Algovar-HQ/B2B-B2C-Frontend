// coding-standard: maintained
"use client";

import { ChevronDown, Trash2, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Button, Title } from "@/components/ui";
import { saveRecentSearch } from "@/lib/recentSearches";
import { searchHref } from "@/lib/searchHref";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import PopularSearches from "./PopularSearches";

type SearchStartPanelProps = { recent: string[]; onClear: () => void };

/** Recent searches shown before Show more, as on the reference site. */
const RECENT_SHOWN = 3;

/** Below the empty search field: the searches of this browser, three until Show more, and popular searches. */
export default function SearchStartPanel({ recent, onClear }: SearchStartPanelProps) {
  const [showAll, setShowAll] = useState(false);
  const firstAdded = useRef<HTMLAnchorElement>(null);
  const text = sanitize(siteData?.search);
  const searches = sanitize(recent, "array");
  const shown = showAll ? searches : searches.slice(0, RECENT_SHOWN);

  return (
    <div className="flex flex-col gap-6">
      {searches.length > 0 && (
        <section>
          <div className="flex items-center justify-between px-6">
            <Title level={4} as="p" className="leading-5.5">{text.recentTitle}</Title>
            <Button variant="ghost" size="icon-sm" onClick={onClear} aria-label="Clear recent searches" className="size-5 min-h-0 text-subtle">
              <Trash2 aria-hidden="true" className="size-5" />
            </Button>
          </div>
          <ul className="mt-1">
            {shown.map((query, index) => (
              <li key={query}>
                <Link
                  ref={index === RECENT_SHOWN ? firstAdded : undefined}
                  href={searchHref({ q: query })}
                  onClick={() => saveRecentSearch(query)}
                  className="block truncate px-6 text-base leading-9.5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {query}
                </Link>
              </li>
            ))}
          </ul>
          {shown.length < searches.length && (
            <Button
              variant="ghost"
              // The button goes away: a mouse keeps the focus in the field, a keyboard moves on to the first search it adds.
              onMouseDown={(event) => event.preventDefault()}
              onClick={(event) => {
                setShowAll(true);
                if (event.detail === 0) requestAnimationFrame(() => firstAdded.current?.focus());
              }}
              className="mt-1 ml-6 h-5 min-h-0 gap-1 p-0 text-sm leading-4.5 font-normal text-subtle underline hover:bg-transparent hover:text-foreground"
            >
              {text.showMore}
              <ChevronDown aria-hidden="true" className="size-4" />
            </Button>
          )}
        </section>
      )}
      <section className="px-6">
        <Title level={4} as="p" className="flex items-center gap-2 leading-5.5">
          <TrendingUp aria-hidden="true" className="size-4 text-primary" />
          {text.popularTitle}
        </Title>
        <div className="mt-4">
          <PopularSearches />
        </div>
      </section>
    </div>
  );
}
