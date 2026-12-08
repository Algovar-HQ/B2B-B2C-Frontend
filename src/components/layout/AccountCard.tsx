// coding-standard: maintained
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Title } from "@/components/ui";
import { cn } from "@/lib/utils";

type AccountCardProps = {
  title: string;
  /** Page with everything, shown as View all at the right of the title. */
  href?: string;
  className?: string;
  children: ReactNode;
};

/** White card of the account dashboard, as on the reference site: a bold title, View all, then its content. */
export default function AccountCard({ title, href, className, children }: AccountCardProps) {
  return (
    <section className={cn("rounded-menu-media bg-surface px-6 py-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <Title level={4} as="h2" className="leading-5.5 font-bold">{title}</Title>
        {href && (
          <Link
            href={href}
            className="flex items-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            View all
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
