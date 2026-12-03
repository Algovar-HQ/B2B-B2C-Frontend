// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { cn } from "@/lib/utils";

type ModalProps = {
  /** Text that opens the modal. Leave out when `open` is controlled from elsewhere. */
  triggerLabel?: ReactNode;
  triggerIcon?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  /** Actions, right-aligned below the content. Leave out when a `Form` inside has its own button. */
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
};

const sizeClassNames = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-2xl" };

/** Centered dialog. */
export default function Modal({
  triggerLabel,
  triggerIcon,
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "md",
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {triggerLabel && (
        <DialogTrigger asChild>
          <OverlayTrigger icon={triggerIcon}>{triggerLabel}</OverlayTrigger>
        </DialogTrigger>
      )}
      <DialogContent
        title={title}
        description={description}
        className={cn(
          "inset-x-4 top-1/2 mx-auto max-h-[90dvh] -translate-y-1/2 rounded-surface border border-border data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          sizeClassNames[size],
        )}
      >
        {children}
        {footer && <div className="mt-6 flex items-center justify-end gap-4">{footer}</div>}
      </DialogContent>
    </Dialog>
  );
}
