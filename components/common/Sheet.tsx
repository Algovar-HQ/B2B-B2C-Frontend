// coding-standard: maintained
"use client";

import { useState, type ReactNode } from "react";
import { Dialog } from "radix-ui";

type SheetProps = {
  triggerLabel: string;
  title: string;
  children: ReactNode;
};

const textButtonClassName =
  "min-h-11 text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring";

/** Side panel opened by a text trigger. Submitting a form inside closes it. */
export default function Sheet({ triggerLabel, title, children }: SheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={textButtonClassName}>
        {triggerLabel}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-(--ds-z-overlay) bg-foreground/40" />
        <Dialog.Content
          aria-describedby={undefined}
          onSubmit={() => setOpen(false)}
          className="fixed inset-y-0 left-0 z-(--ds-z-modal) w-full max-w-xs overflow-y-auto bg-surface p-6 shadow-overlay"
        >
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="text-lg font-semibold text-foreground">
              {title}
            </Dialog.Title>
            <Dialog.Close className={textButtonClassName}>Close</Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
