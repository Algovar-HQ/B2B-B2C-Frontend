// coding-standard: maintained
"use client";

import { ArrowLeft, ChevronRight, Maximize2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Tooltip } from "@/components/common";
import { Button, Paragraph, Text } from "@/components/ui";
import { cn } from "@/lib/utils";
import { selectConversation, toggleBlocked } from "@/stores/chat.store";
import type { ChatConversation } from "@/types/chat";
import ChatAvatar from "./ChatAvatar";
import ChatComposer from "./ChatComposer";
import ChatMoreMenu from "./ChatMoreMenu";
import ChatThread from "./ChatThread";
import { chatToolClassName } from "./chatToolClassName";

type ConversationPaneProps = {
  conversation: ChatConversation;
  pinned: boolean;
  muted: boolean;
  blocked: boolean;
  className?: string;
};

/** Left side of the chat window: the contact, the messages and the box to write. */
export default function ConversationPane({ conversation, pinned, muted, blocked, className }: ConversationPaneProps) {
  const { contact, messages } = conversation;
  const [expanded, setExpanded] = useState(false);

  return (
    <section aria-label={`Conversation with ${contact.name}`} className={cn("flex min-h-0 min-w-0 flex-col", className)}>
      <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-3 lg:px-4">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="All conversations"
          onClick={() => selectConversation(undefined)}
          className={cn(chatToolClassName, "lg:hidden")}
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </Button>
        <ChatAvatar contact={contact} />
        <div className="min-w-0 flex-1">
          <Text strong className="block truncate text-base">{contact.name}</Text>
          {contact.responseTime && (
            <Text size="xs" tone="muted" className="block truncate">Usually answers within {contact.responseTime}</Text>
          )}
        </div>
        <ChatMoreMenu contact={contact} pinned={pinned} muted={muted} blocked={blocked} />
        <Tooltip content="Go to messages">
          <Button asChild variant="ghost" size="icon-sm" className={chatToolClassName}>
            <Link href={`/account/messages?with=${contact.slug}`} aria-label="Open all messages">
              <Maximize2 aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        </Tooltip>
        <Button asChild variant="outline" size="sm" className="hidden min-h-7 gap-1 rounded-full px-2.5 text-xs sm:inline-flex">
          <Link href="/ai-mode">
            <Sparkles aria-hidden="true" className="size-3.5 text-cta" />
            AI Mode
            <ChevronRight aria-hidden="true" className="size-3.5" />
          </Link>
        </Button>
      </header>
      {!expanded && <ChatThread messages={messages} contactName={contact.name} />}
      {blocked ? (
        <div className="shrink-0 border-t border-border p-4 text-center">
          <Paragraph tone="muted">You blocked this contact. Neither of you can write.</Paragraph>
          <Button variant="link" onClick={() => toggleBlocked(contact.slug)}>Unblock</Button>
        </div>
      ) : (
        <ChatComposer contact={contact} expanded={expanded} onExpand={setExpanded} />
      )}
    </section>
  );
}
