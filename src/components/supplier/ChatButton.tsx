// coding-standard: maintained
"use client";

import { MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { openChat } from "@/stores/chat.store";
import type { ChatContact, ChatProduct } from "@/types/chat";

type ChatButtonProps = {
  /** Supplier, or our own team. */
  contact: ChatContact;
  /** The product the chat is about, shown above the message box. */
  product?: ChatProduct;
  /** Round button without the icon, as on the search results. */
  pill?: boolean;
  /** The icon only, its name for screen readers, as in the buy bar of the product page. */
  iconOnly?: boolean;
  /** Size of the round one where it differs, such as its width. */
  className?: string;
};

/** Opens the chat window at the conversation with the contact. The layout of the area holds the window. */
export default function ChatButton({ contact, product, pill = false, iconOnly = false, className }: ChatButtonProps) {
  return (
    <Button
      variant="outline"
      onClick={() => openChat(contact, product)}
      className={cn("px-2", pill && "relative z-10 h-9 min-h-0 rounded-full border-foreground px-6 py-0 leading-4 font-medium", className)}
    >
      {!pill && <MessageSquareText aria-hidden="true" className={iconOnly ? "size-5" : "size-4"} />}
      {iconOnly ? <span className="sr-only">Chat now</span> : "Chat now"}
    </Button>
  );
}
