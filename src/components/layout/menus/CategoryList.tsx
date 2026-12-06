// coding-standard: maintained
"use client";

import { ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { CategoryGroup } from "@/types/homepage";

type CategoryListProps = {
  groups: CategoryGroup[];
  onSelect: (index: number) => void;
  /** Picked group: marked, and scrolled to the top when the list opens. */
  selected?: number;
  /** Size, corners and padding. */
  className?: string;
};

/** Gray list of the category groups with chevrons: the home page list and the left side of its category dialog. */
export default function CategoryList({ groups, onSelect, selected, className }: CategoryListProps) {
  const list = useRef<HTMLUListElement>(null);
  const [opened] = useState(selected);

  useEffect(() => {
    const rows = list.current?.querySelectorAll("li");
    const row = opened === undefined ? undefined : rows?.[opened];
    if (list.current && row && rows?.[0]) list.current.scrollTop = row.offsetTop - rows[0].offsetTop;
  }, [opened]);

  return (
    <ul ref={list} className={cn("overflow-y-auto bg-muted", className)}>
      {groups.map(({ label, image }, index) => (
        <li key={label}>
          <Button
            variant="ghost"
            aria-pressed={selected === undefined ? undefined : index === selected}
            onClick={() => onSelect(index)}
            className={cn(
              "h-12.5 w-full justify-start gap-2 rounded-none border-0 bg-surface-muted pr-5 pl-4 text-left text-base leading-5.5 font-medium whitespace-normal hover:bg-surface",
              index === selected && "border-l-4 border-foreground bg-surface pl-3 font-semibold",
            )}
          >
            {image ? (
              <Image src={image} alt="" width={28} height={28} className="size-7" />
            ) : (
              <Star aria-hidden="true" className="size-7 stroke-[1.25]" />
            )}
            <span className="line-clamp-2 flex-1">{label}</span>
            <ChevronRight aria-hidden="true" className="size-6 stroke-[1.25]" />
          </Button>
        </li>
      ))}
    </ul>
  );
}
