// coding-standard: maintained
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { landingPaths } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { SEARCH_HERO_ID } from "./SearchHero";

/** On landing pages the header search shows only after the large one has scrolled away. */
export default function HeaderSearch({ children }: { children: ReactNode }) {
  const isLanding = landingPaths.includes(usePathname());
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById(SEARCH_HERO_ID);
    if (!isLanding || !hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), {
      // The sticky header covers the top of the page.
      rootMargin: "-120px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isLanding]);

  return (
    <div
      className={cn(
        "order-last w-full lg:order-none lg:w-132 lg:min-w-0 lg:flex-initial",
        isLanding && "hidden",
        isLanding && !heroVisible && "lg:block",
      )}
    >
      {children}
    </div>
  );
}
