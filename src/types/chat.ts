// coding-standard: maintained
import type { Product } from "@/types/product";

/** Whom the buyer writes to: a supplier, or our own team. */
export type ChatContact = { slug: string; name: string; responseTime?: string; logo?: string };

/** The product a chat is about, shown above the message box and sent as a card. */
export type ChatProduct = Pick<Product, "slug" | "title" | "image" | "price" | "moq">;

/** What a business card holds. */
export type ChatCard = { name: string; email: string; phone?: string; company?: string };

/** What a message holds: text, or a card of a product, a picture, a file or a business card. */
export type ChatMessageBody =
  | { kind: "text"; text: string }
  | { kind: "product"; product: ChatProduct }
  | { kind: "image"; src: string; name: string }
  | { kind: "file"; name: string; size: number }
  | { kind: "card"; card: ChatCard };

export type ChatMessage = ChatMessageBody & {
  id: string;
  from: "buyer" | "supplier";
  /** ISO date, with the time when it was written here. */
  date: string;
  /** False for what the buyer wrote here: no chat service delivers it yet. */
  delivered: boolean;
};

export type ChatConversation = { contact: ChatContact; unread: boolean; messages: ChatMessage[] };
