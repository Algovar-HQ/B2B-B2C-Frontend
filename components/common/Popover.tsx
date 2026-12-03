// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { Popover as PopoverRoot, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type PopoverProps = {
  triggerLabel: string;
  triggerIcon?: ReactNode;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "center" | "end";
};

/** Small panel next to its trigger, for a few controls or an explanation. */
export default function Popover({
  triggerLabel,
  triggerIcon,
  children,
  open,
  onOpenChange,
  align = "start",
}: PopoverProps) {
  return (
    <PopoverRoot open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <OverlayTrigger icon={triggerIcon}>{triggerLabel}</OverlayTrigger>
      </PopoverTrigger>
      <PopoverContent align={align} aria-label={triggerLabel}>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}
