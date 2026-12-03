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
    <div id={SEARCH_HERO_ID} className="hero-gradient border-b border-border">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-4 sm:gap-6 sm:pb-8 sm:pt-6">{children}</div>
    </div>
  );
}
