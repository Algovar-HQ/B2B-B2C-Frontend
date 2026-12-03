import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const labelClassName = "text-xs font-medium text-foreground";

export type LabelProps = ComponentProps<"label">;

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      className={cn(labelClassName, className)}
      {...props}
    />
  );
}

/** Title of a group of controls inside a `fieldset`. Looks like a `Label`. */
export function Legend({ className, ...props }: ComponentProps<"legend">) {
  return <legend data-slot="legend" className={cn(labelClassName, className)} {...props} />;
}

export default Label;
