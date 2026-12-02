import Link from "next/link";
import SearchBar from "@/components/home/SearchBar";
import { homepageData } from "@/lib/homepage";
import { navigation } from "@/lib/navigation";

/**
 * Marketplace header:
 * promo strip, account bar, link rows, four tabs, and the main search.
 */
export default function SiteHeader() {
  const { shell } = homepageData;

  return (
    <header className="border-b border-border bg-surface">
      <div className="promo-gradient text-white">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-3 px-6 py-2 text-xs">
          <span>{shell.topBanner.message}</span>
          <Link href="#featured" className="font-semibold hover:underline">
            {shell.topBanner.ctaLabel} →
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
            <span>{shell.deliverTo}</span>
            <span>{shell.language}</span>
            {shell.utilityLinks.map((label) => (
              <Link key={label} href="#" className="hover:underline">
                {label}
              </Link>
            ))}
            {shell.accountLinks.map((label) => (
              <Link
                key={label}
                href="#"
                className="font-semibold text-primary hover:underline"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-6 py-2 text-xs text-foreground">
        <nav aria-label="Discovery" className="flex flex-wrap gap-5">
          {shell.primaryLinks.map((label) => (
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
          {shell.secondaryLinks.map((label) => (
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
            {shell.tabs.map((tab, index) => (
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
              placeholder={shell.search.placeholder}
              suggestions={shell.search.suggestions}
              tools={shell.search.tools}
              buttonLabel={shell.search.buttonLabel}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
