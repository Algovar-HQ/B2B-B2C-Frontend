// coding-standard: maintained
"use client";

import { MessageSquareText } from "lucide-react";
import { Modal } from "@/components/common";
import { Button } from "@/components/ui";
import ChatForm from "./ChatForm";

type ChatButtonProps = {
  /** Supplier, or our own team. */
  name: string;
  responseTime?: string;
};

/** Opens a message form. Sending needs the chat API. */
export default function ChatButton({ name, responseTime }: ChatButtonProps) {
  return (
    // React passes a submit on to the form around this button, although the dialog is outside it.
    <div onSubmit={(event) => event.stopPropagation()} className="contents">
      <Modal
        trigger={
          <Button variant="outline" className="px-2">
            <MessageSquareText aria-hidden="true" className="size-4" />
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
