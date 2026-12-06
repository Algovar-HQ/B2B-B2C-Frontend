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
import { cn } from "@/lib/utils";

type ModalProps = {
  /** Text that opens the modal. */
  triggerLabel?: ReactNode;
  /** Own `Button` that opens it, instead of `triggerLabel`. Leave both out when code opens it with `open`. */
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  /** Actions, right-aligned below the content. Leave out when a `Form` inside has its own button. */
  footer?: ReactNode;
  /** Large dialog whose content has its own headings: the title is then for screen readers only. */
  wide?: boolean;
  /** Size of the dialog and place of its close button, when they differ from both looks above. */
  className?: string;
  closeClassName?: string;
};

/** Centered dialog. */
export default function Modal({
  triggerLabel,
  trigger = triggerLabel && <OverlayTrigger>{triggerLabel}</OverlayTrigger>,
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  wide,
  className,
  closeClassName,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        {...(!description && { "aria-describedby": undefined })}
        className={cn(wide && "h-155 max-w-297.5 overflow-hidden p-0 sm:p-0", className)}
        closeClassName={cn(wide && "top-4 right-4 size-7 min-h-0 [&_svg]:size-7", closeClassName)}
      >
        <DialogHeader className={cn(wide && "sr-only")}>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children && <div className={wide ? "h-full" : "mt-4"}>{children}</div>}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
