// coding-standard: maintained
"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ScrollRow } from "@/components/common";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { AiModeCategory, AiModeData, AiModePrompt } from "@/types/aiMode";
import { aiModeIcons } from "./icons";

type AiModeExamplesProps = {
  categories: AiModeCategory[];
  text: AiModeData["examples"];
  onPick: (prompt: AiModePrompt) => void;
};

/** Example tasks by kind: chips that scroll sideways, then prompts or picture cards that fill the ask. */
export default function AiModeExamples({ categories, text, onPick }: AiModeExamplesProps) {
  const [selected, setSelected] = useState(0);
  const category = categories[selected];

  return (
    <div className="mx-auto max-w-200 pt-8 pb-6">
      <ScrollRow label={text.label} moreLabel={text.more} className="gap-3" arrowClassName="lg:-right-10">
        {categories.map(({ label, icon }, index) => {
          const Icon = icon && aiModeIcons[icon];
          return (
            <Button
              key={label}
              variant="ghost"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={cn(
                "h-10 min-h-0 gap-1 rounded-full px-4 text-sm leading-4.5 font-normal text-muted-foreground",
                index === selected && "bg-muted font-semibold text-foreground",
              )}
            >
              {Icon && <Icon aria-hidden="true" className="size-5" />}
              {label}
            </Button>
          );
        })}
      </ScrollRow>

      {category?.cards ? (
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {category.cards.map(({ title, image, prompt }) => (
            <li key={title}>
              <Button
                variant="ghost"
                onClick={() => onPick({ text: prompt, image })}
                className="h-39 w-full flex-col items-stretch gap-3 overflow-hidden rounded-menu-media border-border bg-surface p-0 text-left font-normal whitespace-normal hover:bg-surface hover:shadow-popup"
              >
                <span className="px-4 pt-4 text-sm leading-4.5 text-muted-foreground">{title}</span>
                <span className="relative mx-6 flex-1">
                  <Image src={image} alt="" fill sizes="210px" className="object-contain object-bottom" />
                </span>
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-3">
          {category?.prompts?.map((prompt) => (
            <li key={prompt.text} className="border-b border-border">
              <Button
                variant="ghost"
                onClick={() => onPick(prompt)}
                className="h-14 min-h-0 w-full justify-start gap-2.5 rounded-xl px-4 text-sm leading-4.5 font-normal text-muted-foreground"
              >
                {prompt.image && (
                  <Image src={prompt.image} alt="" width={54} height={40} className="h-10 w-13.5 rounded-lg bg-muted object-contain" />
                )}
                <span className="min-w-0 flex-1 truncate text-left">{prompt.text}</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
