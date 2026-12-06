// coding-standard: maintained
"use client";

import { ChevronDown, CircleCheck, Sparkles } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { SearchText } from "@/types/searchText";

type ResultsHeadingProps = {
  text: Pick<SearchText, "title" | "titleFor" | "details">;
  query: string;
  /** Shown at the right, such as the sort menu. */
  children: ReactNode;
};

/** Title of the results and Details, which opens how the search was done below it. */
export default function ResultsHeading({ text, query, children }: ResultsHeadingProps) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const { label, query: understanding, steps } = text.details;

  return (
    <>
      <div className="flex min-h-9 flex-wrap items-center gap-x-3 gap-y-2">
        <Title level={1} className="flex items-center gap-1.5 text-xl leading-6.5 font-semibold">
          <Sparkles aria-hidden="true" className="size-6 fill-current text-cta" />
          <span className="bg-(image:--surface-search-button) bg-clip-text text-transparent">{text.title}</span>
          {query && <span className="sr-only">{` ${text.titleFor} "${query}"`}</span>}
        </Title>
        <Button
          variant="ghost"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((current) => !current)}
          className="h-6 min-h-0 gap-1 px-0 py-0 text-base font-normal hover:bg-transparent"
        >
          {label}
          <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-fast", open && "rotate-180")} />
        </Button>
        {/* -my-2: the sort menu keeps its 44px target without making the row taller. */}
        <div className="-my-2 ml-auto flex items-center gap-4">{children}</div>
      </div>
      <ol id={detailsId} hidden={!open} className="mt-3 max-h-53 overflow-y-auto rounded-xl border border-primary px-5 py-4">
        {[
          {
            title: understanding.title,
            text: query ? (
              <>
                {understanding.text} <Text strong className="text-foreground underline decoration-primary">{query}</Text>.
              </>
            ) : (
              understanding.empty
            ),
          },
          ...steps,
        ].map((step) => (
          <li key={step.title} className="pb-3 last:pb-0">
            <Paragraph className="flex items-center gap-2 text-base">
              <CircleCheck aria-hidden="true" className="size-4 fill-primary text-primary-foreground" />
              {step.title}
            </Paragraph>
            <Paragraph tone="muted" className="mt-2 ml-2 border-l border-border pl-4">
              {step.text}
            </Paragraph>
          </li>
        ))}
      </ol>
    </>
  );
}
