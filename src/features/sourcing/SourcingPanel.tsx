// coding-standard: maintained
import type { ReactNode } from "react";

type SourcingPanelProps = { title: string; description: string; children: ReactNode };

/** Heading and width shared by AI Mode, image search and file search. */
export default function SourcingPanel({ title, description, children }: SourcingPanelProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}
