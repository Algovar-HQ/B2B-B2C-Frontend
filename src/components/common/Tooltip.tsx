// coding-standard: maintained
"use client";

import type { ComponentProps, ReactNode } from "react";
import {
  Tooltip as TooltipRoot,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type TooltipProps = Omit<ComponentProps<typeof TooltipTrigger>, "content"> & {
  content: string;
  side?: ComponentProps<typeof TooltipContent>["side"];
  sideOffset?: ComponentProps<typeof TooltipContent>["sideOffset"];
  /** One focusable element. It needs its own accessible name: touch users never see the tooltip. */
  children: ReactNode;
};

/** Props other than these reach the trigger, so a dialog or popover trigger can wrap it. */
export default function Tooltip({ content, side, sideOffset, children, ...triggerProps }: TooltipProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <TooltipRoot>
        <TooltipTrigger asChild {...triggerProps}>{children}</TooltipTrigger>
        <TooltipContent
          {...(side ? { side } : {})}
          {...(sideOffset !== undefined ? { sideOffset } : {})}
        >
          {content}
        </TooltipContent>
      </TooltipRoot>
    </TooltipProvider>
  );
}
