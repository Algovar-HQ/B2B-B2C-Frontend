// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";

type ModalProps = {
  /** Text that opens the modal. Leave out when `open` is controlled from elsewhere. */
  triggerLabel?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  /** Actions, right-aligned below the content. Leave out when a `Form` inside has its own button. */
  footer?: ReactNode;
};

/** Centered dialog. */
export default function Modal({
  triggerLabel,
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {triggerLabel && (
        <DialogTrigger asChild>
          <OverlayTrigger>{triggerLabel}</OverlayTrigger>
        </DialogTrigger>
      )}
      <DialogContent
        title={title}
        description={description}
        className="inset-x-4 top-1/2 mx-auto max-h-[90dvh] max-w-md -translate-y-1/2 rounded-surface border border-border data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
      >
        {children}
        {footer && <div className="mt-6 flex items-center justify-end gap-4">{footer}</div>}
      </DialogContent>
    </Dialog>
  );
}
