// coding-standard: maintained
"use client";

import Image from "next/image";
import Link from "next/link";
import { NavigationMenu } from "radix-ui";
import type { ReactNode } from "react";
import { Title } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

type NavMenuItem = { label: string; href: string; image?: string };

type NavMenuProps = {
  label: string;
  icon: ReactNode;
  items: NavMenuItem[];
  /** Content above the links. */
  children?: ReactNode;
  /** The trigger shows the icon only; the label stays for screen readers. */
  iconOnly?: boolean;
  /**
   * Opens across the nearest positioned parent, such as the sticky header, and dims the page below:
   * every link in a list on the left, the links with an image as round tiles on the right.
   * Otherwise a small panel opens towards the left, below a trigger at the right edge.
   */
  wide?: boolean;
};

const linkClassName =
  "flex items-center gap-2 text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring";

/** Panel of links that opens on hover, click or keyboard, such as the category menu. */
export default function NavMenu({ label, icon, items, children, iconOnly = false, wide = false }: NavMenuProps) {
  const tiles = items.filter((item): item is Required<NavMenuItem> => Boolean(item.image));

  return (
    // Radix positions the wrapper of `List`; the wide panel must reach past it.
    <NavigationMenu.Root aria-label={label} className={cn(wide ? "[&>div]:static!" : "relative")}>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            className={cn(
              "inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-ring",
              iconOnly ? "justify-center" : "min-h-9",
              wide
                ? "relative after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 hover:after:bg-foreground data-[state=open]:after:bg-foreground"
                : "hover:underline",
            )}
          >
            {icon}
            <span className={cn(iconOnly && "sr-only")}>{label}</span>
          </NavigationMenu.Trigger>
          {wide ? (
            <NavigationMenu.Content className="absolute inset-x-0 top-full z-dropdown">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-dvh bg-backdrop-menu" />
              <div className="relative border-t border-border bg-surface">
                <div className="mx-auto flex max-w-page px-10 py-5">
                  <ul className="h-102 w-90 shrink-0 overflow-y-auto border-r border-border pr-4">
                    {items.map((item) => (
                      <li key={item.href}>
                        <NavigationMenu.Link asChild>
                          <Link
                            href={item.href}
                            className={cn(
                              linkClassName,
                              "h-12.5 border-l-4 border-transparent pl-3 text-base hover:border-foreground",
                            )}
                          >
                            {item.image && <Image src={item.image} alt="" width={28} height={28} className="size-7" />}
                            {item.label}
                          </Link>
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                  <div className="min-w-0 flex-1 pt-3 pl-6">
                    <Title level={2} as="p" className="font-medium">{label}</Title>
                    <ul className="mt-6 grid grid-cols-6 gap-x-2.5 gap-y-4">
                      {tiles.map((item) => (
                        <li key={item.href}>
                          <NavigationMenu.Link asChild>
                            <Link
                              href={item.href}
                              className="flex flex-col items-center gap-2 text-center text-sm leading-5.5 text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                            >
                              <Image
                                src={item.image}
                                alt=""
                                width={98}
                                height={98}
                                className="size-24.5 rounded-full bg-muted object-contain p-4"
                              />
                              {item.label}
                            </Link>
                          </NavigationMenu.Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </NavigationMenu.Content>
          ) : (
            <NavigationMenu.Content className="absolute top-full right-0 z-dropdown w-72 rounded-surface border border-border bg-surface p-2 shadow-overlay">
              {children}
              <ul className="flex flex-col gap-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <NavigationMenu.Link asChild>
                      <Link href={item.href} className={cn(linkClassName, "min-h-11 rounded-control px-2 text-sm")}>
                        {item.label}
                      </Link>
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          )}
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
