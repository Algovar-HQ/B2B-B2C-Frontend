// coding-standard: maintained
"use client";

import { Popover } from "radix-ui";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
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

/**
 * Panel below a header icon (or left of a side toolbar item), with an arrow. It opens on mouse hover, and on click or Enter for touch and keyboard.
 * It stays open while a field inside it has the focus, so a native select can open.
 */
export default function HoverPanel({ trigger, label, wide = false, side, flush = false, children }: HoverPanelProps) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number>(undefined);
  const openedByHover = useRef(false);
  const closedByHover = useRef(false);
  const content = useRef<HTMLDivElement>(null);

  function show(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!open) openedByHover.current = true;
    setOpen(true);
  }

  function hide(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    closeTimer.current = window.setTimeout(() => {
      if (content.current?.contains(document.activeElement) && document.activeElement?.matches("input, select")) return;
      closedByHover.current = true;
      setOpen(false);
    }, 150);
  }

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        openedByHover.current = false;
        setOpen(next);
      }}
    >
      <Popover.Trigger
        aria-label={label}
        onPointerEnter={show}
        onPointerLeave={hide}
        onClick={(event) => {
          // A click on a panel the mouse has just opened keeps it open.
          if (!openedByHover.current) return;
          event.preventDefault();
          openedByHover.current = false;
        }}
        className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-ring"
      >
        {trigger}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          ref={content}
          side={side}
          align={side ? "end" : "center"}
          sideOffset={side ? 36 : 12}
          collisionPadding={16}
          onPointerEnter={show}
          onPointerLeave={hide}
          // A panel opened by the mouse leaves the focus where it was.
          onOpenAutoFocus={(event) => openedByHover.current && event.preventDefault()}
          // Moving the focus back would close the panel the mouse went on to.
          onCloseAutoFocus={(event) => {
            if (closedByHover.current) event.preventDefault();
            closedByHover.current = false;
          }}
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
