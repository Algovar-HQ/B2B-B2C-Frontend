// coding-standard: maintained
import Link from "next/link";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import HeaderActions from "./HeaderActions";
import Logo from "./Logo";

/** One bar for full-screen tools such as AI Mode: logo, the search tabs in a row, and the header icons. */
export default function CompactHeader({ active }: { active: string }) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-18 max-w-page items-center gap-8 px-6 lg:px-10">
        <Logo />
        <nav aria-label="Search tabs" className="hidden items-center gap-6 md:flex">
          {siteData.tabs.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === active ? "page" : undefined}
              className={cn(
                "flex h-10 items-center border-b-2 text-base focus-visible:outline-2 focus-visible:outline-ring",
                href === active ? "border-foreground font-bold" : "border-transparent font-medium",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <HeaderActions />
      </div>
    </header>
  );
}
