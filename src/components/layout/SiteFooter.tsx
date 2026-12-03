import Link from "next/link";
import { devNavigation } from "@/lib/navigation";

/** Shared storefront & reference footer. */
export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:px-6">
        <p>B2B / B2C wholesale marketplace foundation.</p>
        <nav aria-label="Developer references" className="flex flex-wrap items-center gap-4 text-xs">
          <Link
            href="/"
            className="hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            Storefront
          </Link>
          {devNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
