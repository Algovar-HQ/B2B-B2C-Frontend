// coding-standard: maintained
import { Globe, MapPin, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { siteData } from "@/lib/site";
import { navigation } from "@/lib/navigation";
import CartLink from "./CartLink";
import CategoryMenu from "./CategoryMenu";
import HeaderSearch from "./HeaderSearch";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import SearchHero from "./SearchHero";
import SearchTabs from "./SearchTabs";

/**
 * Marketplace header:
 * promo strip, a sticky bar with account links and link rows, and on landing pages the large search.
 * Entries whose page does not exist yet are plain text, not links.
 */
export default function SiteHeader() {
  return (
    <>
      <aside aria-label="Announcement" className="promo-gradient text-primary-foreground">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-3 px-6 py-2 text-xs">
          <span>{siteData.topBanner.message}</span>
          <Link href={siteData.topBanner.href} className="font-semibold hover:underline">
            {siteData.topBanner.ctaLabel} →
          </Link>
        </div>
      </aside>

      <header className="z-(--ds-z-sticky) border-b border-border bg-surface lg:sticky lg:top-0">
        <div className="mx-auto flex max-w-page flex-wrap items-center gap-3 px-6 py-3 lg:min-h-18 lg:flex-nowrap lg:gap-6">
          <Logo />
          <Suspense
            fallback={
              <div className="order-last w-full lg:order-none lg:max-w-2xl lg:flex-1">
                <SearchBar compact />
              </div>
            }
          >
            <HeaderSearch>
              <SearchBar compact />
            </HeaderSearch>
          </Suspense>
          <div className="ml-auto flex flex-wrap items-center gap-4 text-xs text-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin aria-hidden="true" className="size-4" />
              {siteData.deliverTo}
            </span>
            <span className="inline-flex items-center gap-1">
              <Globe aria-hidden="true" className="size-4" />
              {siteData.language}
            </span>
            <Link
              href={siteData.signIn.href}
              className="inline-flex items-center gap-1 hover:underline"
            >
              <User aria-hidden="true" className="size-4" />
              {siteData.signIn.label}
            </Link>
            {siteData.accountLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="font-semibold text-primary hover:underline"
              >
                {label}
              </Link>
            ))}
            <CartLink />
          </div>
        </div>

        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-5 px-6 text-xs text-foreground">
          <div className="flex flex-wrap items-center gap-x-5">
            <CategoryMenu />
            <nav aria-label="Discovery" className="flex flex-wrap gap-5">
              {siteData.primaryLinks.map(({ label, href }) =>
                href ? (
                  <Link key={label} href={href} className="hover:underline">
                    {label}
                  </Link>
                ) : (
                  <span key={label} className="text-muted-foreground">
                    {label}
                  </span>
                ),
              )}
            </nav>
          </div>
          <nav aria-label="Company" className="flex flex-wrap gap-5 py-2">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ))}
            {siteData.secondaryLinks.map((label) => (
              <span key={label} className="text-muted-foreground">
                {label}
              </span>
            ))}
          </nav>
        </div>
      </header>

      <Suspense>
        <SearchHero>
          <SearchTabs tabs={siteData.tabs} />
          <SearchBar />
        </SearchHero>
      </Suspense>
    </>
  );
}
