import Link from "next/link";
import { siteData } from "@/lib/site";
import { navigation } from "@/lib/navigation";
import CartLink from "./CartLink";
import SearchBar from "./SearchBar";

/**
 * Marketplace header:
 * promo strip, account bar, link rows, four tabs, and the main search.
 */
export default function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="promo-gradient text-white">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-3 px-6 py-2 text-xs">
          <span>{siteData.topBanner.message}</span>
          <Link href="#featured" className="font-semibold hover:underline">
            {siteData.topBanner.ctaLabel} →
          </Link>
        </div>
      </div>

      <div className="border-b border-border">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-primary"
          >
            B2B / B2C
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-xs text-foreground">
            <span>{siteData.deliverTo}</span>
            <span>{siteData.language}</span>
            {siteData.utilityLinks.map((label) => (
              <Link key={label} href="#" className="hover:underline">
                {label}
              </Link>
            ))}
            {siteData.accountLinks.map((label) => (
              <Link
                key={label}
                href="#"
                className="font-semibold text-primary hover:underline"
              >
                {label}
              </Link>
            ))}
            <CartLink />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-6 py-2 text-xs text-foreground">
        <nav aria-label="Discovery" className="flex flex-wrap gap-5">
          {siteData.primaryLinks.map((label) => (
            <Link key={label} href="#featured" className="hover:underline">
              {label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Company" className="flex flex-wrap gap-5">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
          {siteData.secondaryLinks.map((label) => (
            <Link key={label} href="#" className="hover:underline">
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="hero-gradient border-t border-border">
        <div className="mx-auto max-w-page px-6 pb-8 pt-6">
          <nav
            aria-label="Search tabs"
            className="flex flex-wrap items-center justify-center gap-6 text-2xl font-semibold"
          >
            {siteData.tabs.map((tab, index) => (
              <span
                key={tab}
                className={
                  index === 1
                    ? "border-b-2 border-primary pb-1 text-primary"
                    : "text-foreground"
                }
              >
                {tab}
              </span>
            ))}
          </nav>
          <div className="mt-6">
            <SearchBar
              placeholder={siteData.search.placeholder}
              suggestions={siteData.search.suggestions}
              tools={siteData.search.tools}
              buttonLabel={siteData.search.buttonLabel}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
