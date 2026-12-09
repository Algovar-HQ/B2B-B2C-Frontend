// coding-standard: maintained
"use client";

import { BellOff, MessageSquareText, Pin, Search, X } from "lucide-react";
import Link from "next/link";
import { Tooltip } from "@/components/common";
import { Button, Text } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { cn, sanitize } from "@/lib/utils";
import { closeChat, selectConversation } from "@/stores/chat.store";
import type { ChatConversation, ChatMessage } from "@/types/chat";
import ChatAvatar from "./ChatAvatar";

type ConversationListProps = {
  conversations: ChatConversation[];
  active?: string;
  pinned: string[];
  muted: string[];
  className?: string;
};

/** One line about the last message, such as its text or "Picture". */
function preview(message?: ChatMessage) {
  switch (message?.kind) {
    case "text":
      return message.text;
    case "product":
      return `Product: ${message.product?.title}`;
    case "image":
      return "Picture";
    case "file":
      return message.name;
    case "card":
      return "Business card";
    default:
      return "";
  }
}

const iconButtonClassName = "size-8 min-h-0 text-muted-foreground hover:text-foreground";

/** Right side of the chat window: every conversation, the open one marked. */
export default function ConversationList({ conversations, active, pinned, muted, className }: ConversationListProps) {
  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div className="flex h-16 shrink-0 items-center gap-2 px-4">
        <MessageSquareText aria-hidden="true" className="size-5" />
        <Text strong className="flex-1 text-base">Messages</Text>
        <Tooltip content="Search">
          <Button asChild variant="ghost" size="icon-sm" className={iconButtonClassName}>
            <Link href="/account/messages" aria-label="Search messages">
              <Search aria-hidden="true" className="size-5" />
            </Link>
          </Button>
        </Tooltip>
        <Tooltip content="Close">
          <Button variant="ghost" size="icon-sm" aria-label="Close messages" onClick={closeChat} className={iconButtonClassName}>
            <X aria-hidden="true" className="size-5" />
          </Button>
        </Tooltip>
      </div>
      <ul aria-label="Conversations" className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
        {sanitize(conversations, "array").map(({ contact, unread, messages }) => {
          const last = messages.at(-1);
          return (
            <li key={contact?.slug}>
              <Button
                variant="ghost"
                aria-current={contact?.slug === active ? "true" : undefined}
                onClick={() => selectConversation(contact?.slug)}
                className={cn(
                  "h-auto w-full items-start justify-start gap-2.5 rounded-xl px-2.5 py-3 text-left font-normal",
                  contact?.slug === active && "bg-muted",
                )}
              >
                <span className="relative">
                  <ChatAvatar contact={contact} />
                  {unread && (
                    <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-surface bg-accent-solid">
                      <span className="sr-only">Unread</span>
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1">
                    <Text strong className="truncate">{contact?.name}</Text>
                    {pinned.includes(contact?.slug) && <Pin aria-label="Pinned" className="size-3.5 shrink-0 text-muted-foreground" />}
                    {muted.includes(contact?.slug) && <BellOff aria-label="Muted" className="size-3.5 shrink-0 text-muted-foreground" />}
                    {last && (
                      <Text size="xs" tone="muted" className="ml-auto shrink-0">{formatDate(last.date)}</Text>
                    )}
                  </span>
                  <Text size="xs" tone="muted" className="mt-0.5 block truncate">
                    {preview(last) || (contact?.responseTime ? `Usually answers within ${contact.responseTime}` : "")}
                  </Text>
                </span>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
