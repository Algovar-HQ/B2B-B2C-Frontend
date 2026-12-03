// coding-standard: maintained
"use client";

import { usePathname } from "next/navigation";
import SearchTabLinks, { type SearchTab } from "./SearchTabLinks";

/** Marks the tab of the current page. Wrap in `<Suspense>`: the path can be unknown while prerendering. */
export default function SearchTabs({ tabs }: { tabs: SearchTab[] }) {
  return <SearchTabLinks tabs={tabs} pathname={usePathname()} />;
}
