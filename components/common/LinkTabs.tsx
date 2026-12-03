// coding-standard: maintained
import Link from "next/link";
import { cn } from "@/lib/utils";

type LinkTabsProps = {
  /** Names the group for screen readers, for example "Sort products". */
  label: string;
  items: { label: string; href: string; active: boolean }[];
};

/** Row of text links of which one is active, such as sorting or a category choice. */
export default function LinkTabs({ label, items }: LinkTabsProps) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-x-4 text-sm">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? "true" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center hover:underline focus-visible:outline-2 focus-visible:outline-ring",
            item.active ? "font-semibold text-primary underline" : "text-foreground",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
