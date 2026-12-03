// coding-standard: maintained
import type { ReactNode } from "react";
import { Alert } from "@/components/ui";

type AuthPanelProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function AuthPanel({ title, description, children }: AuthPanelProps) {
  return (
    <section className="flex flex-col gap-6 rounded-surface border border-border bg-surface p-6 shadow-surface">
      <div>
        <h1 className="text-xl font-semibold text-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <Alert title="Accounts are not available yet">
        You can fill in the form. Nothing is saved.
      </Alert>
      {children}
    </section>
  );
}
