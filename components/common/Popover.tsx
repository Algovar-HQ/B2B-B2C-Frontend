// coding-standard: maintained
"use client";

import { useId, type ReactNode } from "react";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { Popover as PopoverRoot, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type PopoverProps = {
  triggerLabel: ReactNode;
  triggerIcon?: ReactNode;
  triggerClassName?: string;
  title: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "center" | "end";
};

/** Small panel next to its trigger, for a few controls or an explanation. */
export default function Popover({
  triggerLabel,
  triggerIcon,
  triggerClassName,
  title,
  children,
  open,
  onOpenChange,
  align = "start",
}: PopoverProps) {
  const titleId = useId();

  return (
    <PopoverRoot open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <OverlayTrigger icon={triggerIcon} className={triggerClassName}>
          {triggerLabel}
        </OverlayTrigger>
      </PopoverTrigger>
      <PopoverContent align={align} aria-labelledby={titleId}>
        <p id={titleId} className="mb-3 text-sm font-semibold">
          {title}
        </p>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}
