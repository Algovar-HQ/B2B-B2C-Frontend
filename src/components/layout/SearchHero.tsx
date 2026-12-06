// coding-standard: maintained
"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { landingPaths } from "@/lib/navigation";

/** `HeaderSearch` watches this element. */
export const SEARCH_HERO_ID = "search-hero";

/** Large search area, only on landing pages. Wrap in `<Suspense>`: the path can be unknown while prerendering. */
export default function SearchHero({ children }: { children: ReactNode }) {
  if (!landingPaths.includes(usePathname())) return null;

  return (
    <div id={SEARCH_HERO_ID} className="bg-(image:--surface-landing) bg-fixed">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-4 sm:gap-5 sm:pt-3 sm:pb-15 lg:px-10">{children}</div>
    </div>
  );
}
