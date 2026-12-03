// coding-standard: maintained
"use client";

import { useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";

type SheetProps = {
  triggerLabel: string;
  triggerIcon?: ReactNode;
  title: string;
  children: ReactNode;
};

/** Side panel from the left. Submitting a form or following a link inside closes it. */
export default function Sheet({ triggerLabel, triggerIcon, title, children }: SheetProps) {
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
        className="inset-y-0 left-0 w-full max-w-xs data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left"
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
