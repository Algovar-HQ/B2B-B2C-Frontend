// coding-standard: maintained
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { siteData } from "@/lib/site";
import HeaderActions from "./HeaderActions";
import HeaderNav from "./HeaderNav";
import HeaderSearch from "./HeaderSearch";
import HeaderShell from "./HeaderShell";
import HeroNote from "./HeroNote";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import ResultTabs from "./ResultTabs";
import SearchBar from "./SearchBar";
import SearchHero from "./SearchHero";
import SearchTabs from "./SearchTabs";

/**
 * Marketplace header:
 * promo strip, a sticky bar with icons and link rows (the result tabs on `/search`), and on landing pages the large search.
 * Below `lg` the links move into `MobileMenu`.
 */
export default function SiteHeader() {
  return (
    <>
      {/* Positioned above the hero background, which reaches up behind the header. */}
      <aside aria-label="Announcement" className="promo-gradient relative z-dropdown text-promo-foreground print:hidden">
        <div className="mx-auto flex min-h-10 max-w-page flex-wrap items-center justify-center gap-x-3 px-6 py-2 text-xs lg:px-10">
          <span>{siteData.topBanner.message}</span>
          <Link href={siteData.topBanner.href} className="inline-flex items-center gap-1 font-semibold hover:underline">
            {siteData.topBanner.ctaLabel}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </aside>

      <HeaderShell>
        <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-1 gap-y-2 px-6 py-2 lg:h-18 lg:flex-nowrap lg:gap-10 lg:px-10 lg:py-0">
          <div className="-ml-3 lg:hidden">
            <MobileMenu />
          </div>
          <Logo />
          <Suspense
            fallback={
              <div className="order-last w-full lg:order-none lg:w-132 lg:min-w-0 lg:flex-initial">
                <SearchBar compact />
              </div>
            }
          >
            <HeaderSearch>
              <SearchBar compact />
            </HeaderSearch>
          </Suspense>
          <HeaderActions />
        </div>

        {/* The result tabs of `/search` take the place of the links. */}
        <div className="mx-auto hidden h-9 max-w-page items-center px-10 text-sm leading-4.5 text-foreground lg:flex [:root:has(#result-tabs)_&]:hidden">
          <HeaderNav />
        </div>
        <Suspense>
          <ResultTabs />
        </Suspense>
      </HeaderShell>

      <Suspense>
        <SearchHero>
          <SearchTabs tabs={siteData.tabs} />
          <SearchBar />
          <HeroNote />
        </SearchHero>
      </Suspense>
    </>
  );
}
