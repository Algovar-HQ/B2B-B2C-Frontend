// coding-standard: maintained
import { Search, Sparkles, Trash2 } from "lucide-react";
import Link from "next/link";
import { Button, Title } from "@/components/ui";
import { saveRecentSearch } from "@/lib/recentSearches";
import { searchHref } from "@/lib/searchHref";
import { siteData } from "@/lib/site";

type SearchStartPanelProps = { recent: string[]; onClear: () => void };

/** Below the empty search field: the searches of this browser and popular searches. */
export default function SearchStartPanel({ recent, onClear }: SearchStartPanelProps) {
  const { recentTitle, popularTitle, popular } = siteData.search;

  return (
    <div className="flex flex-col gap-3">
      {recent.length > 0 && (
        <section>
          <div className="flex items-center justify-between px-6">
            <Title level={4} as="p" className="leading-5.5">{recentTitle}</Title>
            <Button variant="ghost" size="icon-sm" onClick={onClear} aria-label="Clear recent searches" className="size-5 min-h-0 text-subtle">
              <Trash2 aria-hidden="true" className="size-5" />
            </Button>
          </div>
          <ul className="mt-1">
            {recent.map((query) => (
              <li key={query}>
                <Link
                  href={searchHref({ q: query })}
                  onClick={() => saveRecentSearch(query)}
                  className="block px-6 text-base leading-9.5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {query}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="px-6">
        <Title level={4} as="p" className="flex items-center gap-1 leading-5.5">
          <Sparkles aria-hidden="true" className="size-5 text-primary" />
          <span className="text-primary-text">{popularTitle}</span>
        </Title>
        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {popular.map((query) => (
            <li key={query}>
              <Link
                href={searchHref({ q: query })}
                onClick={() => saveRecentSearch(query)}
                className="flex min-h-14.75 items-start gap-2 rounded-popup border border-menu-deal-border bg-menu-deal px-3 py-1.75 text-suggest hover:border-primary focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Search aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                {query}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
