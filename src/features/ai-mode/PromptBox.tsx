// coding-standard: maintained
"use client";

import { ArrowUp, Box, ChevronDown, Plus, X } from "lucide-react";
import Image from "next/image";
import type { Ref } from "react";
import { Button, Textarea } from "@/components/ui";
import type { AiModeData, AiModePrompt } from "@/types/aiMode";

type PromptBoxProps = {
  ref: Ref<HTMLTextAreaElement>;
  prompt: AiModePrompt;
  onChange: (prompt: AiModePrompt) => void;
  placeholder: string;
  text: AiModeData["box"];
  /** Files, the answer mode and sending: what needs an account. */
  onAction: () => void;
};

/** The ask: a picture of an example task, a field that grows with the text, and its buttons. Enter sends. */
export default function PromptBox({ ref, prompt, onChange, placeholder, text, onAction }: PromptBoxProps) {
  return (
    <div className="relative mt-6 rounded-prompt border border-ai-prompt-border bg-surface px-3 pt-3.75 pb-2.75 text-left shadow-prompt focus-within:border-primary after:absolute after:inset-x-10 after:-bottom-3 after:-z-10 after:h-6 after:rounded-full after:bg-(image:--surface-search) after:opacity-30 after:blur-xl">
      {prompt.image && (
        <div className="group relative mb-3 ml-1 size-14 overflow-hidden rounded-xl bg-muted">
          <Image src={prompt.image} alt="" fill sizes="56px" className="object-contain p-2" />
          <Button
            variant="ghost"
            aria-label={text.removeImage}
            onClick={() => onChange({ text: prompt.text })}
            className="absolute top-0.5 right-0.5 size-5 min-h-0 rounded-full bg-foreground/60 p-0 text-background opacity-0 group-hover:opacity-100 hover:bg-foreground focus-visible:opacity-100"
          >
            <X aria-hidden="true" className="size-3" />
          </Button>
        </div>
      )}
      <Textarea
        ref={ref}
        aria-label={placeholder}
        placeholder={placeholder}
        value={prompt.text}
        onChange={(event) => onChange({ ...prompt, text: event.target.value })}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          onAction();
        }}
        className="block field-sizing-content max-h-60 min-h-11 resize-none rounded-none border-0 bg-transparent px-1 py-0 text-base leading-5.5 focus-visible:outline-none"
      />
      <div className="mt-5 flex items-center gap-2">
        <Button variant="outline" aria-label={text.attach} onClick={onAction} className="size-8 min-h-0 rounded-full p-0">
          <Plus aria-hidden="true" className="size-4" />
        </Button>
        <Button
          variant="ghost"
          aria-label={`${text.modeLabel}: ${text.mode}`}
          onClick={onAction}
          className="ml-auto h-7 min-h-0 gap-1 rounded-xl px-2 text-xs leading-4.5 font-medium text-subtle"
        >
          <Box aria-hidden="true" className="size-4" />
          {text.mode}
          <ChevronDown aria-hidden="true" className="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          aria-label={text.send}
          onClick={onAction}
          className="size-8 min-h-0 rounded-full bg-foreground p-0 text-background hover:bg-foreground/85"
        >
          <ArrowUp aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </div>
  );
}
