// coding-standard: maintained
"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/common";
import CategoryBrowser from "@/components/layout/menus/CategoryBrowser";
import CategoryList from "@/components/layout/menus/CategoryList";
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
      <CategoryList groups={groups} onSelect={openAt} className="h-full rounded-xl pb-10" />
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
        <CategoryBrowser dialog groups={groups} browseLabel={browseLabel} defaultSelected={selected} />
      </Modal>
    </nav>
  );
}
