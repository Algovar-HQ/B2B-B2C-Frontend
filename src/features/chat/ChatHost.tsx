// coding-standard: maintained
import type { ReactNode } from "react";
import { sanitize } from "@/lib/utils";
import { getConversations } from "@/services/account";
import type { ChatConversation } from "@/types/chat";
import ChatWindow from "./ChatWindow";

/** The chat window of an area, with the sample conversations of the account until the chat API exists. */
export default async function ChatHost({ signIn }: { signIn: ReactNode }) {
  const conversations = sanitize(await getConversations(), "array").map(
    (conversation): ChatConversation => ({
      contact: { ...conversation?.supplier },
      unread: Boolean(conversation?.unread),
      messages: sanitize(conversation?.messages, "array").map((message, index) => ({
        id: `${conversation?.supplier?.slug}-${index}`,
        from: message?.from,
        date: message?.date,
        delivered: true,
        kind: "text",
        text: message?.text,
      })),
    }),
  );

  return <ChatWindow conversations={conversations} signIn={signIn} />;
}
