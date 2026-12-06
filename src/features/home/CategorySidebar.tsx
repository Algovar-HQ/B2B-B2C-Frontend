// coding-standard: maintained
"use client";

import { ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/common";
import CategoryBrowser from "@/components/layout/menus/CategoryBrowser";
import { Button } from "@/components/ui";
import type { CategoryGroup, HomepageData } from "@/types/homepage";

type CategorySidebarProps = {
  groups: CategoryGroup[];
  text: HomepageData["categoryList"];
  browseLabel: string;
};

/** Category list left of the cards: a click opens every category in a dialog, on the one clicked. */
export default function CategorySidebar({ groups, text, browseLabel }: CategorySidebarProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);

  const openAt = (index: number) => {
    setSelected(index);
    setOpen(true);
  };

  return (
    <nav aria-label={text.title} className="group relative hidden h-76 w-75 shrink-0 lg:mr-3 lg:block">
      <ul className="h-full overflow-y-auto rounded-xl bg-muted pb-10">
        {groups.map(({ label, image }, index) => (
          <li key={label}>
            <Button
              variant="ghost"
              onClick={() => openAt(index)}
              className="h-12.5 w-full justify-start gap-2 rounded-none border-0 bg-surface-muted pr-5 pl-4 text-left text-base leading-5.5 font-medium whitespace-normal hover:bg-surface"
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
      <Modal
        wide
        open={open}
        onOpenChange={setOpen}
        title={text.title}
        trigger={
          <Button
            variant="ghost"
            onClick={() => setSelected(0)}
            className="absolute bottom-2 left-1/2 h-8 min-h-0 -translate-x-1/2 gap-1 rounded-full bg-surface px-4 text-xs font-medium opacity-0 shadow-float group-hover:opacity-100 hover:bg-surface focus-visible:opacity-100"
          >
            {text.viewAll}
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>
        }
      >
        <CategoryBrowser groups={groups} browseLabel={browseLabel} defaultSelected={selected} className="h-full" />
      </Modal>
    </nav>
  );
}
