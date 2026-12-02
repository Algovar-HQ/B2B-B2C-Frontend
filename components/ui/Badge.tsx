import type { ComponentProps } from "react";

export type BadgeProps = ComponentProps<"span">;

/**
 * Small presentational primitive. No state, no browser APIs, so it stays a
 * Server Component even when rendered inside a page or another component.
 */
export default function Badge({ className = "", ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 ${className}`}
      {...props}
    />
  );
}
