// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";

type ModalProps = {
  /** Text that opens the modal. */
  triggerLabel?: ReactNode;
  /** Own `Button` that opens it, instead of `triggerLabel`. */
  trigger?: ReactNode;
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
  trigger = <OverlayTrigger>{triggerLabel}</OverlayTrigger>,
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent {...(!description && { "aria-describedby": undefined })}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children && <div className="mt-4">{children}</div>}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
