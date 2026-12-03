// coding-standard: maintained
import { Globe, MapPin, User } from "lucide-react";
import Link from "next/link";
import { siteData } from "@/lib/site";
import { navigation } from "@/lib/navigation";
import CartLink from "./CartLink";
import Logo from "./Logo";
import SearchBar from "./SearchBar";

/**
 * Marketplace header:
 * promo strip, account bar, link rows, four tabs, and the main search.
 * Entries whose page does not exist yet are plain text, not links.
 */
export default function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="promo-gradient text-primary-foreground">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-3 px-6 py-2 text-xs">
          <span>{siteData.topBanner.message}</span>
          <Link href={siteData.topBanner.href} className="font-semibold hover:underline">
            {siteData.topBanner.ctaLabel} →
          </Link>
        </div>
      </div>

      <div className="border-b border-border">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Logo />
          <div className="flex flex-wrap items-center gap-4 text-xs text-foreground">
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
      </div>

      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-6 py-2 text-xs text-foreground">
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
        <nav aria-label="Company" className="flex flex-wrap gap-5">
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
