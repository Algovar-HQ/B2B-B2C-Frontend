// coding-standard: maintained
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type OverlayTriggerProps = ComponentProps<"button"> & {
  /** Shown instead of the text, which then stays for screen readers only. */
  icon?: ReactNode;
};

/**
 * Text or icon that opens or closes a dialog, sheet, menu or popover.
 * The composites in `components/common` render it. Not for other actions: those use `Button`.
 */
export function OverlayTrigger({ icon, className, children, ...props }: OverlayTriggerProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
        icon && "min-w-11 justify-center text-foreground",
        className,
      )}
      {...props}
    >
      {icon}
      {icon ? <span className="sr-only">{children}</span> : children}
    </button>
  );
}
