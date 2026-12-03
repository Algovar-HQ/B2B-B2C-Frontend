// coding-standard: maintained
import type { ReactNode } from "react";
import { Paragraph, Title } from "@/components/ui";

type SourcingPanelProps = { title: string; description: string; children: ReactNode };

/** Heading and width shared by AI Mode, image search and file search. */
export default function SourcingPanel({ title, description, children }: SourcingPanelProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <Title level={1}>{title}</Title>
        <Paragraph tone="muted" className="mt-1">{description}</Paragraph>
      </div>
      {children}
    </div>
  );
}
