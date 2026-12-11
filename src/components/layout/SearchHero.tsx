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
    <div id={SEARCH_HERO_ID} className="relative">
      {/* Reaches up behind the see-through header of `HeaderShell`; the promo strip above covers the rest. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-40 bottom-0 bg-(image:--surface-landing)" />
      <div className="relative mx-auto flex max-w-page flex-col gap-3 px-6 pt-6 pb-3 sm:gap-5 sm:pt-8 sm:pb-10 lg:px-10">{children}</div>
    </div>
  );
}
