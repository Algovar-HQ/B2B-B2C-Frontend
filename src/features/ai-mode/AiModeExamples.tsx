// coding-standard: maintained
"use client";

import { ArrowUpRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  const [atEnd, setAtEnd] = useState(true);
  const row = useRef<HTMLDivElement>(null);
  const category = categories[selected];

  useEffect(() => {
    const chips = row.current;
    if (!chips) return;
    const update = () => setAtEnd(chips.scrollLeft + chips.clientWidth >= chips.scrollWidth - 1);
    const observer = new ResizeObserver(update);
    observer.observe(chips);
    chips.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      chips.removeEventListener("scroll", update);
    };
  }, []);

  const scrollOn = () => row.current?.scrollBy({ left: row.current.clientWidth / 2, behavior: "smooth" });

  return (
    <div className="mx-auto max-w-200 pt-8 pb-6">
      <div className="relative">
        <div
          ref={row}
          role="group"
          aria-label={text.label}
          className={cn("flex gap-3 overflow-x-auto scrollbar-none", !atEnd && "mask-r-from-85%")}
        >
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
        </div>
        {!atEnd && (
          <Button
            variant="outline"
            aria-label={text.more}
            onClick={scrollOn}
            className="absolute top-1/2 right-0 size-8 min-h-0 -translate-y-1/2 rounded-full p-0 lg:-right-10"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>
        )}
      </div>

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
