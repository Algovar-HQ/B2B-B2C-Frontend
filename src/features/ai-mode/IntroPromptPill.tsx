// coding-standard: maintained
"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui";
import { useRotation } from "@/hooks/use-rotation";

const PROMPT_SECONDS = 3;

type IntroPromptPillProps = { prompts: string[]; send: string; onSend: () => void };

/** Small ask that stays at the bottom of the window, showing example tasks in turn. */
export default function IntroPromptPill({ prompts, send, onSend }: IntroPromptPillProps) {
  const [active] = useRotation(prompts.length, PROMPT_SECONDS);

  return (
    <div className="fixed inset-x-4 bottom-6 z-sticky mx-auto flex h-12 max-w-95 items-center gap-3 rounded-full bg-surface pr-1.5 pl-5 shadow-popup">
      <span key={active} className="min-w-0 flex-1 truncate text-left text-base text-subtle animate-in fade-in">
        {prompts[active]}
      </span>
      <Button variant="search" size="sm" onClick={onSend} className="gap-1 px-3 text-sm">
        <Search aria-hidden="true" className="size-4" />
        {send}
      </Button>
    </div>
  );
}
