// coding-standard: maintained
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Title } from "@/components/ui";

type PanelProps = {
  title: string;
  /** Icon before the title, as on the settings cards of the reference site. */
  icon?: LucideIcon;
  children: ReactNode;
};

/** Titled block of a page in the customer area: a light gray card with a line below its bold title. */
export default function Panel({ title, icon: Icon, children }: PanelProps) {
  return (
    <section className="rounded-menu-media bg-surface-muted px-6 pt-4 pb-8">
      <Title level={4} as="h2" className="flex items-center gap-2 border-b border-border pb-4 leading-5.5 font-bold">
        {Icon && <Icon aria-hidden="true" className="size-5" />}
        {title}
      </Title>
      <div className="mt-5">{children}</div>
    </section>
  );
}
