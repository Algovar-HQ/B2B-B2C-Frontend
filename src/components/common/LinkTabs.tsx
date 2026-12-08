// coding-standard: maintained
import Link from "next/link";
import { cn } from "@/lib/utils";

type LinkTabsProps = {
  /** Names the group for screen readers, for example "Categories". */
  label: string;
  items: { label: string; href: string; active: boolean }[];
  /** Gray pills in one row that scrolls sideways, instead of tabs with a line below. */
  chips?: boolean;
};

/**
 * Row of links that shows which is active, as the customer area of the reference site: tabs with a dark line below the
 * active one, or gray pills with a dark border around it.
 */
export default function LinkTabs({ label, items, chips = false }: LinkTabsProps) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex",
        chips ? "scrollbar-none min-w-0 gap-4 overflow-x-auto p-0.5 text-sm" : "flex-wrap gap-x-6 border-b border-border text-base",
      )}
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          aria-current={item.active ? "true" : undefined}
          className={cn(
            "inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-ring",
            chips
              ? "h-9 rounded-full border bg-muted px-4 font-semibold"
              : "-mb-px h-10.5 border-b-2 pb-5 leading-5.5",
            item.active
              ? cn("text-foreground", chips ? "border-foreground" : "border-foreground font-semibold")
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
