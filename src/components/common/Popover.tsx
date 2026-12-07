// coding-standard: maintained
"use client";

import { useId, type ReactNode } from "react";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { Popover as PopoverRoot, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Title } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

type PopoverProps = {
  triggerLabel: ReactNode;
  triggerClassName?: string;
  title: string;
  /** The title for screen readers only, when the content shows its own heading or none. */
  hideTitle?: boolean;
  /** Size and padding of the panel, when they differ. */
  className?: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Small panel next to its trigger, for a few controls or an explanation. */
export default function Popover({
  triggerLabel,
  triggerClassName,
  title,
  hideTitle = false,
  className,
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
      <PopoverContent align="start" aria-labelledby={titleId} className={className}>
        <Title level={5} as="p" id={titleId} className={cn("mb-3", hideTitle && "sr-only")}>
          {title}
        </Title>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}
