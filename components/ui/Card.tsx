import type { ComponentProps, ReactNode } from "react";

export type CardProps = ComponentProps<"div"> & {
  title: string;
  description?: string;
  children?: ReactNode;
};

/**
 * Generic layout primitive for grouping content.
 * Server Component by default - add "use client" only when interactivity is needed.
 */
export default function Card({
  title,
  description,
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <section
      className={`rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
      {...props}
    >
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      {description && (
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </section>
  );
}
