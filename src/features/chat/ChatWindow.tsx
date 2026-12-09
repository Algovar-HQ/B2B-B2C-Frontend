// coding-standard: maintained
"use client";

import { MessageSquareText } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Modal } from "@/components/common";
import { Paragraph } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { cn, sanitize } from "@/lib/utils";
import { closeChat, useChatStore } from "@/stores/chat.store";
import type { ChatConversation } from "@/types/chat";
import ConversationList from "./ConversationList";
import ConversationPane from "./ConversationPane";

type ChatWindowProps = {
  /** Sample conversations until the chat API exists. */
  conversations?: ChatConversation[];
  /** Sign-in form for a visitor, passed from the layout. */
  signIn: ReactNode;
};

/**
 * The chat of the whole area, as on alibaba.com: a window at the bottom right with the conversation on the left and all
 * conversations on the right; the whole screen on a phone. A visitor signs in first. `ChatButton` opens it.
 */
export default function ChatWindow({ conversations, signIn }: ChatWindowProps) {
  const { data: profile, isPending } = useProfile();
  const chat = useChatStore();
  const signedIn = useRef(false);

  // Signing out closes the window instead of asking to sign in again.
  useEffect(() => {
    if (profile) signedIn.current = true;
    else if (signedIn.current && !isPending) {
      signedIn.current = false;
      closeChat();
    }
  }, [profile, isPending]);

  if (!chat.open) return null;
  if (!profile) {
    return (
      <Modal
        open={!isPending}
        onOpenChange={(open) => !open && closeChat()}
        title="Sign in to chat"
        description="Suppliers answer in your messages."
      >
        {signIn}
      </Modal>
    );
  }

  const sample = sanitize(conversations, "array");
  const started = chat.recent
    .filter((contact) => !sample.some((conversation) => conversation?.contact?.slug === contact.slug))
    .map((contact): ChatConversation => ({ contact, unread: false, messages: [] }));
  // Pinned ones first, then those written to on this visit, the latest first.
  const order = (slug: string) => {
    const recent = chat.recent.findIndex((contact) => contact.slug === slug);
    return (chat.pinned.includes(slug) ? 0 : 1000) + (recent < 0 ? 999 : recent);
  };
  const list = [...started, ...sample]
    .filter((conversation) => !chat.deleted.includes(conversation?.contact?.slug))
    .map((conversation) => ({
      ...conversation,
      unread: conversation.unread && !chat.read.includes(conversation.contact.slug),
      messages: [...sanitize(conversation?.messages, "array"), ...(chat.written[conversation.contact.slug] ?? [])],
    }))
    .sort((first, second) => order(first.contact.slug) - order(second.contact.slug));
  const current = list.find((conversation) => conversation.contact.slug === chat.active);

  return (
    <section
      aria-label="Chat"
      className="fixed inset-0 z-overlay flex bg-surface text-foreground lg:inset-auto lg:right-15 lg:bottom-0 lg:h-144.5 lg:max-h-dvh lg:w-211 lg:overflow-hidden lg:rounded-t-xl lg:shadow-chat-window print:hidden"
    >
      {current ? (
        <ConversationPane
          key={current.contact.slug}
          conversation={current}
          pinned={chat.pinned.includes(current.contact.slug)}
          muted={chat.muted.includes(current.contact.slug)}
          blocked={chat.blocked.includes(current.contact.slug)}
          className="flex-1"
        />
      ) : (
        <div className="hidden flex-1 flex-col items-center justify-center gap-2 bg-surface-muted text-muted-foreground lg:flex">
          <MessageSquareText aria-hidden="true" className="size-10" />
          <Paragraph tone="muted">Choose a conversation.</Paragraph>
        </div>
      )}
      <ConversationList
        conversations={list}
        active={chat.active}
        pinned={chat.pinned}
        muted={chat.muted}
        className={cn("w-full border-border lg:w-73.5 lg:shrink-0 lg:border-l", current && "hidden lg:flex")}
      />
    </section>
  );
}
