// coding-standard: maintained
"use client";

import { ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Paragraph, Title } from "@/components/ui";
import type { AiModeData, AiModePrompt } from "@/types/aiMode";
import AiModeExamples from "./AiModeExamples";
import PromptBox from "./PromptBox";

type AiModeStartProps = { data: AiModeData; onAction: () => void };

/** Puts `?q=` in the ask, such as a search or products brought from the search results. */
function PromptFromUrl({ onPrompt }: { onPrompt: (prompt: AiModePrompt) => void }) {
  const query = useSearchParams().get("q");
  useEffect(() => {
    if (query) onPrompt({ text: query });
  }, [query, onPrompt]);
  return null;
}

/** Start screen: the heading and the ask stay at the top while the example tasks scroll below them. */
export default function AiModeStart({ data, onAction }: AiModeStartProps) {
  const [prompt, setPrompt] = useState<AiModePrompt>({ text: "" });
  const field = useRef<HTMLTextAreaElement>(null);

  const pick = (example: AiModePrompt) => {
    setPrompt(example);
    field.current?.focus();
  };

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {/* The URL is unknown while the page is prerendered. */}
      <Suspense>
        <PromptFromUrl onPrompt={setPrompt} />
      </Suspense>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 scrollbar-none">
        <div className="sticky top-0 z-10 -mx-6 bg-background px-6 pt-10 text-center sm:pt-30">
          <div className="mx-auto max-w-200">
            <Link
              href="/ai-mode/intro"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm leading-4.5 font-semibold hover:opacity-80 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Sparkles aria-hidden="true" className="size-4 fill-current text-cta" />
              <span className="bg-(image:--surface-search-button) bg-clip-text text-transparent">{data.promo}</span>
              <ChevronRight aria-hidden="true" className="size-4 text-cta" />
            </Link>
            <Title level={1} className="mt-2 leading-10.5">
              {/* `text-tab` sits on its own span: `cn` would drop it next to the text color. */}
              <span className="text-tab">{data.title}</span>
            </Title>
            <PromptBox
              ref={field}
              prompt={prompt}
              onChange={setPrompt}
              placeholder={data.placeholder}
              text={data.box}
              onAction={onAction}
            />
          </div>
        </div>
        <AiModeExamples categories={data.categories} text={data.examples} onPick={pick} />
      </div>
      <Paragraph tone="subtle" className="py-2 text-center leading-4">
        <span className="text-fine">{data.disclaimer}</span>
      </Paragraph>
    </div>
  );
}
