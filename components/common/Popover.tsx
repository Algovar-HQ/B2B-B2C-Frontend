// coding-standard: maintained
"use client";

import { useId, type ReactNode } from "react";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { Popover as PopoverRoot, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type PopoverProps = {
  triggerLabel: ReactNode;
  triggerClassName?: string;
  title: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Small panel next to its trigger, for a few controls or an explanation. */
export default function Popover({
  triggerLabel,
  triggerClassName,
  title,
  children,
  open,
  onOpenChange,
}: PopoverProps) {
  const titleId = useId();

  return (
    <PopoverRoot open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <OverlayTrigger className={triggerClassName}>{triggerLabel}</OverlayTrigger>
      </PopoverTrigger>
      <PopoverContent align="start" aria-labelledby={titleId}>
        <p id={titleId} className="mb-3 text-sm font-semibold">
          {title}
        </p>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}
