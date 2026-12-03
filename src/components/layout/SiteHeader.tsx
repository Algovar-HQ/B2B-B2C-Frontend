import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { env } from "@/lib/env";
import { getHomepageData } from "@/services/homepage";

/**
 * Global storefront header: promo strip, brand & account utility bar, and discovery links.
 * Homepage search & discovery tabs live inside HomeSearchHero so inner pages stay compact.
 */
export default function SiteHeader() {
  const { shell } = getHomepageData();

  return (
    <header className="border-b border-border bg-surface">
      <div className="promo-gradient text-promo-foreground">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-3 px-4 py-2 text-xs sm:px-6">
          <span>{shell.topBanner.message}</span>
          <Link
            href="/#featured"
            className="inline-flex items-center gap-1 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {shell.topBanner.ctaLabel}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-b border-border">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {env.NEXT_PUBLIC_APP_NAME}
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs text-foreground sm:gap-4">
            <span className="text-muted-foreground">{shell.deliverTo}</span>
            <span className="text-muted-foreground">{shell.language}</span>
            {shell.utilityLinks.map((label) => (
              <Link
                key={label}
                href="#"
                className="inline-flex min-h-9 items-center hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {label}
              </Link>
            ))}
            {shell.accountLinks.map((label) => (
              <Link
                key={label}
                href="#"
                className="inline-flex min-h-9 items-center font-semibold text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {label}
              </Link>
            ))}
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-foreground sm:gap-3 sm:px-6">
        <nav aria-label="Discovery" className="flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-5">
          {shell.primaryLinks.map((label) => (
            <Link
              key={label}
              href="/#featured"
              className="inline-flex min-h-9 items-center hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Marketplace info" className="flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-5">
          {shell.secondaryLinks.map((label) => (
            <Link
              key={label}
              href="#"
              className="inline-flex min-h-9 items-center text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
