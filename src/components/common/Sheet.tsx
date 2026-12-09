// coding-standard: maintained
"use client";

import { useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";

type SheetProps = {
  triggerLabel?: string;
  triggerIcon?: ReactNode;
  /** Own `Button` that opens it, instead of `triggerLabel`. */
  trigger?: ReactNode;
  title: string;
  children: ReactNode;
};

/**
 * Side panel from the left. Submitting a form, following a link or clicking a `data-sheet-close`
 * element inside closes it.
 */
export default function Sheet({
  triggerLabel,
  triggerIcon,
  trigger = <OverlayTrigger icon={triggerIcon}>{triggerLabel}</OverlayTrigger>,
  title,
  children,
}: SheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        onSubmit={() => setOpen(false)}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a, [data-sheet-close]")) setOpen(false);
        }}
        className="top-0 left-0 h-dvh max-h-none w-full max-w-xs translate-x-0 translate-y-0 rounded-none border-0 data-closed:slide-out-to-left data-closed:zoom-out-100 data-open:slide-in-from-left data-open:zoom-in-100"
      >
        <DialogTitle className="mb-4">{title}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
