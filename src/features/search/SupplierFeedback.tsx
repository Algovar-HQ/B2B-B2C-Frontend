// coding-standard: maintained
"use client";

import { ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { Button, Paragraph } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { SearchText } from "@/types/searchText";

type SupplierFeedbackProps = { text: Pick<SearchText["suppliers"], "question" | "helpful" | "notHelpful"> };

/** Whether the recommended suppliers helped. It only marks the answer: nothing is sent until there is an API for it. */
export default function SupplierFeedback({ text }: SupplierFeedbackProps) {
  const [answer, setAnswer] = useState<"helpful" | "notHelpful">();
  const options = [
    { value: "helpful", label: text.helpful, Icon: ThumbsUp },
    { value: "notHelpful", label: text.notHelpful, Icon: ThumbsDown },
  ] as const;

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
      <Paragraph tone="muted" className="text-base">{text.question}</Paragraph>
      <div className="flex items-center divide-x divide-border">
        {options.map(({ value, label, Icon }) => (
          <Button
            key={value}
            variant="ghost"
            aria-pressed={answer === value}
            onClick={() => setAnswer((current) => (current === value ? undefined : value))}
            className={cn("min-h-8 gap-1 rounded-none px-3 text-xs font-normal text-muted-foreground", answer === value && "text-primary-text")}
          >
            <Icon aria-hidden="true" className={cn("size-3.5", answer === value && "fill-current")} />
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
