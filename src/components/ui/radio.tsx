import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type RadioProps = ComponentProps<"input">;

export function Radio({ className, ...props }: RadioProps) {
  return (
    <input
      type="radio"
      data-slot="radio"
      className={cn(
        "size-4 cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export default Radio;
