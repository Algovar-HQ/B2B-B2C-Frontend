// coding-standard: maintained
"use client";

import { useId, type ReactNode } from "react";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { Popover as PopoverRoot, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Title } from "@/components/ui/typography";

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
        <Title level={5} as="p" id={titleId} className="mb-3">
          {title}
        </Title>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}
