// coding-standard: maintained
"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * The sticky `<header>`. Over the large search of a landing page it is transparent without a line below, showing the
 * background of the hero that reaches up behind it, until the page scrolls or a menu opens. Positioned at every width, so it
 * stays above that background. `#search-hero` is `SEARCH_HERO_ID` from `SearchHero`.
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
      className={
        "relative z-sticky border-b border-border bg-surface lg:sticky lg:top-0 print:hidden [:root:has(#search-hero)_&[data-scrolled=false]:not(:has(nav_[data-state=open]))]:border-transparent [:root:has(#search-hero)_&[data-scrolled=false]:not(:has(nav_[data-state=open]))]:bg-transparent " +
        (scrolled ? "transition-colors duration-fast" : "transition-none")
      }
    >
      {children}
    </header>
  );
}
