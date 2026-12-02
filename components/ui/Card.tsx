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
      className={`rounded-surface border border-border bg-surface p-6 shadow-surface ${className}`}
      {...props}
    >
      <h2 className="text-lg font-semibold text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-1 text-sm text-muted-foreground">
          {description}
        </p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </section>
  );
}
