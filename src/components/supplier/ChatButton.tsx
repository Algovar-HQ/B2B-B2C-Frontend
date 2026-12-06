// coding-standard: maintained
"use client";

import { MessageSquareText } from "lucide-react";
import { Modal } from "@/components/common";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import ChatForm from "./ChatForm";

type ChatButtonProps = {
  /** Supplier, or our own team. */
  name: string;
  responseTime?: string;
  /** Round button without the icon, as on the search results. */
  pill?: boolean;
  /** Size of the round one where it differs, such as its width. */
  className?: string;
};

/** Opens a message form. Sending needs the chat API. */
export default function ChatButton({ name, responseTime, pill = false, className }: ChatButtonProps) {
  return (
    // React passes a submit on to the form around this button, although the dialog is outside it.
    <div onSubmit={(event) => event.stopPropagation()} className="contents">
      <Modal
        trigger={
          <Button
            variant="outline"
            className={cn("px-2", pill && "relative z-10 h-9 min-h-0 rounded-full border-foreground px-6 py-0 leading-4 font-medium", className)}
          >
            {!pill && <MessageSquareText aria-hidden="true" className="size-4" />}
            Chat now
          </Button>
        }
        title={`Chat with ${name}`}
        description={`${responseTime ? `Usually answers within ${responseTime}. ` : ""}Messages cannot be sent yet.`}
      >
        <ChatForm />
      </Modal>
    </div>
  );
}
