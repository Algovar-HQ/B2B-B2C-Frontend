// coding-standard: maintained
import { ArrowRight, Globe, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Popover } from "@/components/common";
import { Button, Paragraph, Text } from "@/components/ui";
import { siteData } from "@/lib/site";
import { navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import AccountMenu from "./AccountMenu";
import CartLink, { iconLinkClassName } from "./CartLink";
import CategoryMenu from "./CategoryMenu";
import Destination from "./Destination";
import HeaderLinks from "./HeaderLinks";
import HeaderSearch from "./HeaderSearch";
import HeaderShell from "./HeaderShell";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import SearchBar from "./SearchBar";
import SearchHero from "./SearchHero";
import SearchTabs from "./SearchTabs";
import ThemeToggle from "./ThemeToggle";

/**
 * Marketplace header:
 * promo strip, a sticky bar with icons and link rows, and on landing pages the large search.
 * Below `lg` the links move into `MobileMenu`.
 */
export default function SiteHeader() {
  return (
    <>
      <aside aria-label="Announcement" className="promo-gradient text-promo-foreground print:hidden">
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
          <div className="ml-auto flex items-center text-sm text-foreground lg:gap-7">
            <div className="hidden lg:block">
              <Destination />
            </div>
            <div className="hidden lg:block">
              <Popover
                title="Language and currency"
                triggerClassName="min-h-0 text-foreground"
                triggerLabel={
                  <>
                    <Globe aria-hidden="true" className="size-6" />
                    <span className="sr-only">Language and currency: {siteData.language}</span>
                  </>
                }
              >
                <Paragraph className="mb-4">{siteData.language}</Paragraph>
                <div className="flex items-center justify-between gap-4">
                  <Text size="sm">Theme</Text>
                  <ThemeToggle />
                </div>
              </Popover>
            </div>
            <CartLink />
            <Link href="/account" className={cn(iconLinkClassName, "lg:hidden")}>
              <User aria-hidden="true" className="size-6" />
              <span className="sr-only">My account</span>
            </Link>
            <div className="hidden lg:block">
              <AccountMenu />
            </div>
            {siteData.accountLinks.map(({ label, href }) => (
              <Button key={label} asChild variant="cta" size="md" className="hidden lg:inline-flex">
                <Link href={href}>{label}</Link>
              </Button>
            ))}
          </div>
        </div>

        <div className="mx-auto hidden h-9 max-w-page items-center justify-between gap-x-7 px-10 text-sm leading-4.5 text-foreground lg:flex">
          <div className="flex items-center gap-x-7">
            <CategoryMenu />
            <HeaderLinks label="Discovery" items={siteData.primaryLinks} />
          </div>
          <HeaderLinks label="Company" items={[...navigation, ...siteData.secondaryLinks]} />
        </div>
      </HeaderShell>

      <Suspense>
        <SearchHero>
          <SearchTabs tabs={siteData.tabs} />
          <SearchBar />
        </SearchHero>
      </Suspense>
    </>
  );
}
