// coding-standard: maintained
import { ClipboardList, Factory, Globe, Trophy } from "lucide-react";
import Link from "next/link";
import { Title } from "@/components/ui";
import { env } from "@/lib/env";
import { cn } from "@/lib/utils";
import type { WelcomeData } from "@/types/homepage";

const icons = { quote: ClipboardList, customize: Factory, ranking: Trophy, worldwide: Globe };

/** Gray greeting strip right below the large search, with quick links on the right. */
export default function WelcomeBar({ welcome, className }: { welcome: WelcomeData; className?: string }) {
  return (
    <section className={cn("-mt-6 flex min-h-20 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 bleed-muted", className)}>
      <Title level={2} className="leading-6.5 font-bold">
        {welcome.title} {env.NEXT_PUBLIC_APP_NAME}
      </Title>
      <div className="flex min-w-0 items-center">
        {welcome.links.map(({ label, href, icon }, index) => {
          const Icon = icons[icon];
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-w-0 items-center gap-1.5 text-base leading-6 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring",
                index > 0 && "ml-4 border-l border-border-strong pl-4",
              )}
            >
              <Icon aria-hidden="true" className="size-7 shrink-0 stroke-[1.5]" />
              <span className="truncate sm:max-w-40">{label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
