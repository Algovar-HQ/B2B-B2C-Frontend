// coding-standard: maintained
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationMenu } from "radix-ui";
import { useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MegaMenuItem = {
  label: string;
  icon?: ReactNode;
  /** Page of the entry. One without `href` or `panel` has no page yet and is plain text. */
  href?: string;
  /** Opens across the header on hover, click or keyboard. */
  panel?: ReactNode;
  /** Less space around the panel, for a long list such as the categories. */
  compact?: boolean;
};

type MegaMenuProps = {
  label: string;
  /** Entries on the left. */
  items: MegaMenuItem[];
  /** Entries on the right. */
  endItems: MegaMenuItem[];
};

const entryClassName =
  "relative inline-flex h-9 items-center gap-1 focus-visible:outline-2 focus-visible:outline-ring after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 hover:after:bg-foreground";

function Entry({ item }: { item: MegaMenuItem }) {
  if (item.panel) {
    return (
      <NavigationMenu.Item>
        <NavigationMenu.Trigger
          className={cn(
            entryClassName,
            "data-[state=open]:after:bg-foreground data-[state=open]:before:absolute data-[state=open]:before:-inset-x-3 data-[state=open]:before:top-full data-[state=open]:before:h-3",
          )}
        >
          {item.icon}
          {item.label}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content className="absolute inset-x-0 top-[calc(100%-1px)] z-dropdown duration-fast ease-out data-[state=open]:animate-in data-[state=open]:fade-in-0">
          {/* The page shows through the dim layer: pointing at it closes the panel. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-dvh bg-backdrop-menu" />
          <div className="relative border-t border-border bg-surface">
            <div className={cn("mx-auto max-w-page px-10", item.compact ? "py-5" : "py-10")}>{item.panel}</div>
          </div>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
    );
  }

  return (
    <NavigationMenu.Item>
      {item.href ? (
        <NavigationMenu.Link asChild>
          <Link href={item.href} className={entryClassName}>
            {item.label}
          </Link>
        </NavigationMenu.Link>
      ) : (
        <span className="inline-flex h-9 items-center">{item.label}</span>
      )}
    </NavigationMenu.Item>
  );
}

/** Row of header links whose panels open across the whole header and dim the page below, as on the reference site. */
export default function MegaMenu({ label, items, endItems }: MegaMenuProps) {
  const pathname = usePathname();
  const [value, setValue] = useState("");
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setValue("");
  }

  // A link inside a panel closes it.
  function closeOnLink(event: MouseEvent) {
    if ((event.target as Element).closest("a")) setValue("");
  }

  return (
    // Radix positions the wrapper of `List`; the panels must reach across the header.
    <NavigationMenu.Root
      aria-label={label}
      delayDuration={50}
      skipDelayDuration={300}
      value={value}
      onValueChange={setValue}
      onClick={closeOnLink}
      className="w-full [&>div]:static!"
    >
      <NavigationMenu.List className="flex items-center gap-7">
        {items.map((item) => (
          <Entry key={item.label} item={item} />
        ))}
        <li aria-hidden="true" className="flex-1" />
        {endItems.map((item) => (
          <Entry key={item.label} item={item} />
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
