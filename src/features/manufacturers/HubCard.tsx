// coding-standard: maintained
import type { ReactNode } from "react";
import { Title } from "@/components/ui";
import { cn } from "@/lib/utils";

type HubCardProps = {
  title: ReactNode;
  /** Lets a link of the page jump to the card. */
  id?: string;
  className?: string;
  children: ReactNode;
};

/** White card of the row below the greeting, with its title. */
export default function HubCard({ title, id, className, children }: HubCardProps) {
  return (
    <section id={id} className={cn("scroll-mt-32 rounded-xl bg-surface p-4", className)}>
      <Title level={3} as="h2" className="flex items-center gap-1.5 leading-6 font-bold">
        {title}
      </Title>
      {children}
    </section>
  );
}
