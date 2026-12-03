// coding-standard: maintained
"use client";

import Image from "next/image";
import Link from "next/link";
import { NavigationMenu } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type NavMenuProps = {
  label: string;
  icon: ReactNode;
  items: { label: string; href: string; image?: string }[];
  /** Content above the links. */
  children?: ReactNode;
  /** Opens towards the left, for a trigger at the right edge. */
  end?: boolean;
};

/** Panel of links that opens on hover, click or keyboard, such as the category menu. */
export default function NavMenu({ label, icon, items, children, end = false }: NavMenuProps) {
  return (
    <NavigationMenu.Root aria-label={label} className="relative">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="inline-flex min-h-11 items-center gap-1 hover:underline focus-visible:outline-2 focus-visible:outline-ring">
            {icon}
            {label}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className={cn(
              "absolute top-full z-dropdown rounded-surface border border-border bg-surface p-2 shadow-overlay",
              end ? "right-0 w-72" : "left-0 w-72 sm:w-md",
            )}>
            {children}
            <ul className={cn("grid gap-1", !end && "grid-cols-2")}>
              {items.map((item) => (
                <li key={item.href}>
                  <NavigationMenu.Link asChild>
                    <Link
                      href={item.href}
                      className="flex min-h-11 items-center gap-2 rounded-control px-2 text-sm text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      {item.image && (
                        <Image
                          src={item.image}
                          alt=""
                          width={32}
                          height={32}
                          className="size-8 rounded-xs bg-media"
                        />
                      )}
                      {item.label}
                    </Link>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
