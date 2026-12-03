// coding-standard: maintained
"use client";

import { useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { cn } from "@/lib/utils";

type SheetProps = {
  triggerLabel: string;
  triggerIcon?: ReactNode;
  title: string;
  side?: "left" | "right";
  children: ReactNode;
};

const sideClassNames = {
  left: "left-0 data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
  right: "right-0 data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
};

/** Side panel. Submitting a form or following a link inside closes it. */
export default function Sheet({
  triggerLabel,
  triggerIcon,
  title,
  side = "left",
  children,
}: SheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <OverlayTrigger icon={triggerIcon}>{triggerLabel}</OverlayTrigger>
      </DialogTrigger>
      <DialogContent
        title={title}
        onSubmit={() => setOpen(false)}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
        className={cn("inset-y-0 w-full max-w-xs", sideClassNames[side])}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
