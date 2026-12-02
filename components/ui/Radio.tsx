import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type RadioProps = ComponentProps<"input">;

export default function Radio({ className, ...props }: RadioProps) {
  return (
    <input
      type="radio"
      className={cn(
        "size-4 accent-primary focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
