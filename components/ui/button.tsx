import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type ButtonProps = ComponentProps<"button">;

/** Shared visual style. Used by Button and by link-based CTAs. */
export const buttonClassName =
  "cta-gradient inline-flex min-h-10 items-center justify-center gap-2 rounded-control bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity duration-fast ease-standard hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

/**
 * The only button style in the project.
 * One shape, one color, one size — no variant/type decisions to make.
 * Use a plain text link for low-emphasis actions instead of adding a variant.
 */
export default function Button({
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonClassName, className)}
      {...props}
    />
  );
}
