// coding-standard: maintained
import { ArrowRight, Globe, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { TextLink } from "@/components/ui";
import { siteData } from "@/lib/site";
import { navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import AccountMenu from "./AccountMenu";
import CartLink, { iconLinkClassName } from "./CartLink";
import CategoryMenu from "./CategoryMenu";
import Destination from "./Destination";
import HeaderLinks from "./HeaderLinks";
import HeaderSearch from "./HeaderSearch";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import SearchBar from "./SearchBar";
import SearchHero from "./SearchHero";
import SearchTabs from "./SearchTabs";
import ThemeToggle from "./ThemeToggle";

/**
 * Marketplace header:
 * promo strip, a sticky bar with account links and link rows, and on landing pages the large search.
 * Below `lg` the links move into `MobileMenu`.
 */
export default function SiteHeader() {
  return (
    <>
      <aside aria-label="Announcement" className="promo-gradient text-promo-foreground print:hidden">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-x-3 px-6 py-2 text-xs">
          <span>{siteData.topBanner.message}</span>
          <Link href={siteData.topBanner.href} className="inline-flex items-center gap-1 font-semibold hover:underline">
            {siteData.topBanner.ctaLabel}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </aside>

      <header className="z-sticky border-b border-border bg-surface lg:sticky lg:top-0 print:hidden">
        <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-1 gap-y-2 px-6 py-2 lg:min-h-18 lg:flex-nowrap lg:gap-6">
          <div className="-ml-3 lg:hidden">
            <MobileMenu />
          </div>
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
          <div className="ml-auto flex items-center text-xs text-foreground lg:gap-4">
            <div className="hidden lg:block">
              <Destination />
            </div>
            <span className="hidden items-center gap-1 lg:inline-flex">
              <Globe aria-hidden="true" className="size-4" />
              {siteData.language}
            </span>
            <Link href="/account" className={cn(iconLinkClassName, "lg:hidden")}>
              <User aria-hidden="true" className="size-5" />
              <span className="sr-only">My account</span>
            </Link>
            <div className="hidden lg:block">
              <AccountMenu />
            </div>
            {siteData.accountLinks.map(({ label, href }) => (
              <TextLink key={label} href={href} className="hidden lg:inline">
                {label}
              </TextLink>
            ))}
            <CartLink />
            <div className="hidden lg:block">
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="mx-auto hidden max-w-page items-center justify-between gap-x-5 px-6 text-xs text-foreground lg:flex">
          <div className="flex items-center gap-x-5">
            <CategoryMenu />
            <HeaderLinks label="Discovery" items={siteData.primaryLinks} />
          </div>
          <HeaderLinks label="Company" items={[...navigation, ...siteData.secondaryLinks]} />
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
