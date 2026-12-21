// coding-standard: maintained
"use client";

import { ChevronRight, LayoutGrid, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/common";
import CategoryBrowser from "@/components/layout/menus/CategoryBrowser";
import { Button } from "@/components/ui";
import type { CategoryGroup, HomepageData } from "@/types/homepage";

export type CategorySidebarProps = {
  groups: CategoryGroup[];
  text: HomepageData["categoryList"];
  browseLabel: string;
};

/** Category list left of the hero slider: a click opens every category in a dialog, on the one clicked. */
export default function CategorySidebar({ groups, text, browseLabel }: CategorySidebarProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);

  const openAt = (index: number) => {
    setSelected(index);
    setOpen(true);
  };

  return (
    <nav
      aria-label={text.title}
      className="hidden h-112 w-68 shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-surface lg:flex"
    >
      <ul className="flex-1 overflow-y-auto py-1.5">
        {groups.map(({ label, image }, index) => (
          <li key={label}>
            <Button
              variant="ghost"
              onClick={() => openAt(index)}
              className="h-10 min-h-0 w-full justify-start gap-2.5 rounded-none px-3.5 text-left text-sm font-medium whitespace-normal text-foreground hover:bg-surface-muted hover:text-primary-text"
            >
              {image ? (
                <Image
                  src={image}
                  alt=""
                  width={22}
                  height={22}
                  className="size-5.5 shrink-0 rounded-xs object-cover"
                />
              ) : (
                <Star aria-hidden="true" className="size-5.5 shrink-0 stroke-[1.5] text-muted-foreground" />
              )}
              <span className="line-clamp-1 flex-1">{label}</span>
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            </Button>
          </li>
        ))}
      </ul>

      <div className="border-t border-border">
        <Modal
          wide
          open={open}
          onOpenChange={setOpen}
          title={text.title}
          trigger={
            <Button
              variant="ghost"
              onClick={() => setSelected(0)}
              className="h-11 w-full justify-start gap-2.5 rounded-none border-0 bg-surface px-3.5 text-sm font-semibold text-foreground hover:bg-surface-muted hover:text-primary-text"
            >
              <LayoutGrid aria-hidden="true" className="size-4.5 shrink-0 text-muted-foreground" />
              <span className="flex-1 text-left">{text.viewAll}</span>
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            </Button>
          }
        >
          <CategoryBrowser dialog groups={groups} browseLabel={browseLabel} defaultSelected={selected} />
        </Modal>
      </div>
    </nav>
  );
}
