// coding-standard: maintained
"use client";

import { usePathname } from "next/navigation";
import { Popover } from "radix-ui";
import { useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type HoverPanelProps = {
  /** Visible content of the trigger, such as an icon. */
  trigger: ReactNode;
  /** Name of the trigger for screen readers. */
  label: string;
  /** Width of the panel: 360px, or 380px for `wide`. */
  wide?: boolean;
  /** Opens left of the trigger with the bottoms lined up, instead of below it. */
  side?: "left";
  /** No padding, for content with its own areas, such as the cart with its fixed footer. */
  flush?: boolean;
  children: ReactNode;
};

/** Panel below a header icon (or left of a side toolbar item), with an arrow. It opens on click or Enter, never on hover. */
export default function HoverPanel({ trigger, label, wide = false, side, flush = false, children }: HoverPanelProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  function closeOnLink(event: MouseEvent) {
    if ((event.target as Element).closest("a")) setOpen(false);
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        aria-label={label}
        className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-ring"
      >
        {trigger}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side={side}
          align={side ? "end" : "center"}
          sideOffset={side ? 14 : 12}
          collisionPadding={16}
          onClick={closeOnLink}
          className={cn(
            "z-modal rounded-popup border border-border-strong bg-surface text-sm leading-4.5 text-foreground shadow-popup",
            wide ? "w-95" : "w-90",
            !flush && "p-5",
          )}
        >
          {children}
          <Popover.Arrow width={16} height={8} className="fill-surface" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** Closes the panel it sits in, such as a Save button: wrap the button with `asChild`. */
export const HoverPanelClose = Popover.Close;
