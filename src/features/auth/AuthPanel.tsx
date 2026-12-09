// coding-standard: maintained
import type { ReactNode } from "react";
import { Paragraph, Title } from "@/components/ui";

type AuthPanelProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function AuthPanel({ title, description, children }: AuthPanelProps) {
  return (
    <div className="mx-auto w-full max-w-md px-6 py-8">
      <section className="flex flex-col gap-6 rounded-surface border border-border bg-surface p-6 shadow-surface">
        <div>
          <Title level={1}>{title}</Title>
          <Paragraph tone="muted" className="mt-1">{description}</Paragraph>
        </div>
        {children}
      </section>
    </div>
  );
}
