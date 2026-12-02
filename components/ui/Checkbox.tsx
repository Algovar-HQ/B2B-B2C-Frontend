import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type CheckboxProps = ComponentProps<"input">;

export default function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className={cn(
        "size-4 rounded-xs accent-primary focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
