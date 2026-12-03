// coding-standard: maintained
import Link from "next/link";
import { cn } from "@/lib/utils";

export type SearchTab = { label: string; href: string };

type SearchTabLinksProps = { tabs: SearchTab[]; pathname?: string };

/** Pages without their own tab belong to Products. */
export default function SearchTabLinks({ tabs, pathname }: SearchTabLinksProps) {
  const activeHref = tabs.find((tab) => tab.href === pathname)?.href ?? "/search";

  return (
    <nav
      aria-label="Search tabs"
      className="flex flex-wrap items-center justify-center gap-6 text-2xl font-semibold"
    >
      {tabs.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === activeHref ? "true" : undefined}
          className={cn(
            "focus-visible:outline-2 focus-visible:outline-ring",
            href === activeHref
              ? "border-b-2 border-primary pb-1 text-primary"
              : "text-foreground hover:text-primary",
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
