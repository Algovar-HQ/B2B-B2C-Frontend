// coding-standard: maintained
"use client";

import { ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import { Paragraph, TextLink } from "@/components/ui";
import { env } from "@/lib/env";
import type { ChatMessage } from "@/types/chat";
import ChatMessageItem from "./ChatMessageItem";

/** The messages of one conversation below the protection notice, scrolled to the latest. */
export default function ChatThread({ messages, contactName }: { messages: ChatMessage[]; contactName: string }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages.length]);

  return (
    <div ref={list} className="min-h-0 flex-1 overflow-y-auto bg-surface-muted px-4 py-4">
      <Paragraph
        size="xs"
        className="mx-auto mb-4 flex max-w-sm items-start gap-2 rounded-xl bg-surface px-3 py-2 text-muted-foreground"
      >
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-primary-text" />
        <span>
          Keep your chats and orders on {env.NEXT_PUBLIC_APP_NAME} so order protection covers them.{" "}
          <TextLink href="/help/buyer-help-center" size="xs">Learn more</TextLink>
        </span>
      </Paragraph>
      <ol aria-label={`Messages with ${contactName}`} className="flex flex-col gap-3">
        {messages.map((message) => (
          <ChatMessageItem key={message.id} message={message} contactName={contactName} />
        ))}
      </ol>
    </div>
  );
}
