// coding-standard: maintained
"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { ConfirmDialog, DropdownMenu, Modal, Popover, Sheet, Tooltip } from "@/components/common";
import ShowcaseSection from "./ShowcaseSection";

const textClassName = "text-sm text-muted-foreground";

export default function OverlayShowcase() {
  return (
    <ShowcaseSection
      id="overlays"
      title="Dialogs, menus and panels"
      description="Composites from components/common. Never assemble the Radix parts in a feature."
    >
      <div className="flex flex-wrap items-center gap-x-6">
        <Modal triggerLabel="Modal" title="Size guide" description="Measured flat, in centimeters.">
          <p className={textClassName}>Chest 52, length 70.</p>
        </Modal>
        <ConfirmDialog
          triggerLabel="Confirm dialog"
          title="Remove this address?"
          description="You can add it again later."
          confirmLabel="Remove"
          onConfirm={async () => {}}
        />
        <Sheet triggerLabel="Sheet" title="Filters">
          <p className={textClassName}>Side panel.</p>
        </Sheet>
        <DropdownMenu
          triggerLabel="Dropdown menu"
          items={[
            { label: "Newest", href: "#overlays", selected: true },
            { label: "Oldest", href: "#schema-form", selected: false },
          ]}
        />
        <Popover triggerLabel="Popover" title="Minimum order">
          <p className={textClassName}>A few controls or an explanation.</p>
        </Popover>
        <Tooltip content="Names an icon on hover and focus">
          <Link
            href="#overlays"
            className="inline-flex size-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Info aria-hidden="true" className="size-5" />
            <span className="sr-only">Tooltip example</span>
          </Link>
        </Tooltip>
      </div>
    </ShowcaseSection>
  );
}
