// coding-standard: maintained
"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button, Title } from "@/components/ui";
import { cn } from "@/lib/utils";

type Tile = { label: string; href: string; image: string };

export type CategoryGroup = {
  label: string;
  /** Icon of the entry on the left; the first group, without one, gets a star. */
  image?: string;
  /** Page with everything in the group, linked next to its title. */
  href?: string;
  tiles: Tile[];
};

type CategoryBrowserProps = { groups: CategoryGroup[]; browseLabel: string };

/** Height of the panel: the window below the header, as on the reference site. */
const heightClassName = "h-[calc(100dvh-19.5rem)] min-h-60";

/** All categories: pick a group on the left, its round tiles show on the right. */
export default function CategoryBrowser({ groups, browseLabel }: CategoryBrowserProps) {
  const [selected, setSelected] = useState(0);
  const group = groups[selected];

  return (
    <div className="flex">
      <ul className={cn("w-90 shrink-0 overflow-y-auto border-r border-border pr-4", heightClassName)}>
        {groups.map(({ label, image }, index) => (
          <li key={label}>
            <Button
              variant="ghost"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={cn(
                "h-12.5 w-full justify-start rounded-none border-0 border-l-4 border-transparent pl-3 text-base font-normal hover:bg-muted hover:font-semibold",
                index === selected && "border-foreground bg-muted font-semibold",
              )}
            >
              {image ? (
                <Image src={image} alt="" width={28} height={28} className="size-7" />
              ) : (
                <Star aria-hidden="true" className="size-7 stroke-[1.25]" />
              )}
              {label}
            </Button>
          </li>
        ))}
      </ul>
      {group && (
        <div className={cn("min-w-0 flex-1 overflow-y-auto pl-6", heightClassName)}>
          <div className="flex items-center justify-between gap-4">
            <Title level={2} as="p" className="font-medium">{group.label}</Title>
            {group.href && (
              <Link href={group.href} className="text-sm underline focus-visible:outline-2 focus-visible:outline-ring">
                {browseLabel}
              </Link>
            )}
          </div>
          <ul className="mt-6 grid grid-cols-6 gap-x-2.5 gap-y-4">
            {group.tiles.map(({ label, href, image }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex flex-col items-center gap-2 text-center text-sm leading-5.5 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <Image src={image} alt="" width={98} height={98} className="size-24.5 rounded-full bg-muted object-contain p-4" />
                  <span className="line-clamp-2">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
