// coding-standard: maintained
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout";
import { Button } from "@/components/ui";
import { getAiModeIntro } from "@/services/aiMode";

/** Page about AI Mode: its own light background, the logo and a way into AI Mode, without the shop menus. */
export default async function AiModeIntroLayout({ children }: LayoutProps<"/ai-mode/intro">) {
  const { getStarted } = await getAiModeIntro();

  return (
    <div className="flex-1 bg-ai-intro">
      <header className="mx-auto flex h-21 max-w-page items-center justify-between px-6 lg:px-14">
        <Logo />
        <Button asChild variant="search" size="md" className="gap-1.5 px-5 text-base font-semibold">
          <Link href="/ai-mode">
            <Sparkles aria-hidden="true" className="size-5 fill-current" />
            {getStarted}
          </Link>
        </Button>
      </header>
      <main>{children}</main>
    </div>
  );
}
