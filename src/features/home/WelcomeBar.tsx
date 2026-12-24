// coding-standard: maintained
import { ChevronRight, ClipboardList, Factory, Globe, Trophy } from "lucide-react";
import Link from "next/link";
import { Button, Title } from "@/components/ui";
import { env } from "@/lib/env";
import { sanitize } from "@/lib/utils";
import type { WelcomeData } from "@/types/homepage";

const icons = { quote: ClipboardList, customize: Factory, ranking: Trophy, worldwide: Globe };

/** Gray greeting strip right below the large search, with quick links on the right. */
export default function WelcomeBar({ welcome }: { welcome?: WelcomeData }) {
  return (
    <section className="-mt-6 flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3 bleed-muted">
      <Title level={2} className="font-bold">
        {welcome?.title} {env.NEXT_PUBLIC_APP_NAME}
      </Title>
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
        {sanitize(welcome?.links, "array").map((link) => {
          const Icon = icons[link?.icon];
          return (
            <Button key={link?.href} asChild variant="outline" className="justify-start rounded-full py-1 pr-3 pl-1.5 lg:min-h-10">
              <Link href={link?.href}>
                <span className="flex size-7 items-center justify-center rounded-full bg-primary-subtle text-primary-text">
                  {Icon && <Icon aria-hidden="true" className="size-4" />}
                </span>
                {link?.label}
                <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground max-sm:ml-auto" />
              </Link>
            </Button>
          );
        })}
      </div>
    </section>
  );
}
