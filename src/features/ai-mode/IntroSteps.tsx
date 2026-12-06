// coding-standard: maintained
"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui";
import { useRotation } from "@/hooks/use-rotation";
import { cn } from "@/lib/utils";
import type { AiModeIntroData } from "@/types/aiMode";
import { aiModeIcons } from "./icons";
import IntroHeading from "./IntroHeading";

const STEP_SECONDS = 6;

type IntroStepsProps = { steps: AiModeIntroData["steps"]; send: string };

/** How it works: the tasks in a list on the left, opening in turn, and an example of the open one on the right. */
export default function IntroSteps({ steps, send }: IntroStepsProps) {
  const [active, setActive] = useRotation(steps.items.length, STEP_SECONDS);
  const step = steps.items[active];

  return (
    <section className="px-6 py-24">
      <IntroHeading eyebrow={steps.eyebrow} title={steps.title} />
      <div className="mx-auto mt-16 grid max-w-300 gap-10 lg:grid-cols-[minmax(0,26rem)_1fr]">
        <ul className="border-l-2 border-border">
          {steps.items.map(({ icon, title, text }, index) => {
            const Icon = aiModeIcons[icon];
            const open = index === active;
            return (
              <li key={title}>
                <Button
                  variant="ghost"
                  aria-pressed={open}
                  onClick={() => setActive(index)}
                  className={cn(
                    "-ml-0.5 h-auto min-h-0 w-full flex-col items-start gap-2 rounded-none border-0 border-l-2 px-6 py-4 text-left font-normal whitespace-normal hover:bg-transparent",
                    open ? "border-ai-intro-accent" : "border-transparent text-subtle hover:text-foreground",
                  )}
                >
                  {open ? (
                    <>
                      <span className="flex items-center gap-2 text-3xl leading-9 font-black text-ai-intro-accent">
                        <Icon aria-hidden="true" className="size-8" />
                        {title}
                      </span>
                      <span className="text-sm leading-5.5 text-foreground">{text}</span>
                    </>
                  ) : (
                    <span className="text-base">{title}</span>
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
        {step && (
          <div className="relative flex min-h-110 flex-col items-center gap-6 overflow-hidden rounded-prompt bg-(image:--surface-landing) p-8 shadow-popup">
            <span className="flex h-14 w-full max-w-110 items-center gap-3 rounded-full bg-surface pr-2 pl-6 shadow-popup">
              <span className="min-w-0 flex-1 truncate text-left text-lg font-semibold">{step.prompt}</span>
              <span className="inline-flex h-10 items-center gap-1 rounded-full bg-(image:--surface-search-button) px-4 text-sm font-medium text-primary-foreground">
                <Search aria-hidden="true" className="size-4" />
                {send}
              </span>
            </span>
            <span className="relative w-full flex-1 rounded-menu-media bg-surface">
              <Image src={step.image} alt="" fill sizes="600px" className="object-contain p-8" />
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
