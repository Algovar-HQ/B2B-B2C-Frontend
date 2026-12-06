// coding-standard: maintained
"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * The sticky `<header>`. Over the large search of a landing page it shares its background and has no
 * line below, until the page scrolls. `#search-hero` is `SEARCH_HERO_ID` from `SearchHero`.
 */
export default function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="z-sticky border-b border-border bg-surface transition-colors duration-fast lg:sticky lg:top-0 print:hidden [:root:has(#search-hero)_&[data-scrolled=false]:not(:has(nav_[data-state=open]))]:border-transparent [:root:has(#search-hero)_&[data-scrolled=false]:not(:has(nav_[data-state=open]))]:bg-(image:--surface-landing) [:root:has(#search-hero)_&[data-scrolled=false]:not(:has(nav_[data-state=open]))]:bg-fixed"
    >
      {children}
    </header>
  );
}
