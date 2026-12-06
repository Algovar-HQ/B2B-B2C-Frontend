// coding-standard: maintained
"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button, Title } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { CategoryGroup } from "@/types/homepage";

type CategoryBrowserProps = {
  groups: CategoryGroup[];
  browseLabel: string;
  /** Group picked when it opens. */
  defaultSelected?: number;
  /** Height other than the header panel's, such as `h-full` in a dialog. */
  className?: string;
};

/** Height of the panel: the window below the header, as on the reference site. */
const heightClassName = "h-[calc(100dvh-19.5rem)] min-h-60";

/** All categories: pick a group on the left, its round tiles show on the right. */
export default function CategoryBrowser({ groups, browseLabel, defaultSelected = 0, className }: CategoryBrowserProps) {
  const [selected, setSelected] = useState(defaultSelected);
  const group = groups[selected];

  return (
    <div className={cn("flex", heightClassName, className)}>
      <ul className="h-full w-90 shrink-0 overflow-y-auto border-r border-border pr-4">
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
        <div className="h-full min-w-0 flex-1 overflow-y-auto pl-6">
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
