// coding-standard: maintained
import { ClipboardList, Factory, Globe, Trophy } from "lucide-react";
import Link from "next/link";
import { Title } from "@/components/ui";
import { env } from "@/lib/env";
import { cn, sanitize } from "@/lib/utils";
import type { WelcomeData } from "@/types/homepage";

const icons = { quote: ClipboardList, customize: Factory, ranking: Trophy, worldwide: Globe };

/** Gray greeting strip right below the large search, with quick links on the right. */
export default function WelcomeBar({ welcome, className }: { welcome?: WelcomeData; className?: string }) {
  return (
    <section className={cn("-mt-6 flex min-h-20 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 bleed-muted", className)}>
      <Title level={2} className="leading-6.5 font-bold">
        {welcome?.title} {env.NEXT_PUBLIC_APP_NAME}
      </Title>
      <div className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-0">
        {sanitize(welcome?.links, "array").map((link, index) => {
          const Icon = icons[link?.icon];
          return (
            <Link
              key={link?.href}
              href={link?.href}
              className={cn(
                "flex min-w-0 items-center gap-1.5 text-base leading-6 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring",
                index > 0 && "sm:ml-4 sm:border-l sm:border-border-strong sm:pl-4",
              )}
            >
              {Icon && <Icon aria-hidden="true" className="size-7 shrink-0 stroke-[1.5]" />}
              <span className="lg:max-w-40 lg:truncate">{link?.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
