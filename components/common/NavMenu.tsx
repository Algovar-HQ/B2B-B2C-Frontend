// coding-standard: maintained
"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NavigationMenu } from "radix-ui";

type NavMenuProps = {
  label: string;
  items: { label: string; href: string; image?: string }[];
};

/** Panel of links that opens on hover, click or keyboard, such as the category menu. */
export default function NavMenu({ label, items }: NavMenuProps) {
  return (
    <NavigationMenu.Root aria-label={label} className="relative">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="inline-flex min-h-11 items-center gap-1 hover:underline focus-visible:outline-2 focus-visible:outline-ring">
            <Menu aria-hidden="true" className="size-4" />
            {label}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="absolute top-full left-0 z-(--ds-z-dropdown) w-72 rounded-surface border border-border bg-surface p-2 shadow-overlay sm:w-md">
            <ul className="grid grid-cols-2 gap-1">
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
