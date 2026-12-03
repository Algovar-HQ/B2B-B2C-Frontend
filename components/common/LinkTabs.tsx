// coding-standard: maintained
import Link from "next/link";
import { cn } from "@/lib/utils";

type LinkTabsProps = {
  /** Names the group for screen readers, for example "Sort products". */
  label: string;
  items: { label: string; href: string; active: boolean }[];
  /** Bordered filter chips in one row that scrolls sideways, instead of text links. */
  chips?: boolean;
};

/** Row of links that shows which are active, such as sorting, a category choice or quick filters. */
export default function LinkTabs({ label, items, chips = false }: LinkTabsProps) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex text-sm",
        chips ? "min-w-0 gap-2 overflow-x-auto p-1" : "flex-wrap gap-x-4",
      )}
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          aria-current={item.active ? "true" : undefined}
          className={cn(
            "inline-flex min-h-11 shrink-0 items-center focus-visible:outline-2 focus-visible:outline-ring",
            chips
              ? "rounded-control border border-border px-3 hover:border-border-strong"
              : "hover:underline",
            item.active ? "font-semibold text-primary" : "text-foreground",
            item.active && (chips ? "border-primary" : "underline"),
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
