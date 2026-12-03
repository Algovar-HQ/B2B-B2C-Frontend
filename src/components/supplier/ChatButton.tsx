// coding-standard: maintained
"use client";

import { MessageSquareText } from "lucide-react";
import { useState } from "react";
import { Form, Modal } from "@/components/common";
import { Button } from "@/components/ui";
import { useSendChatMessage } from "@/hooks/use-chat";
import { chatSchema } from "@/schemas/chat.schema";
import type { Supplier } from "@/types/supplier";

type ChatButtonProps = { supplier: Pick<Supplier, "name" | "responseTime"> };

/** Opens a message to the supplier. Sending needs the chat API. */
export default function ChatButton({ supplier }: ChatButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)} className="px-2">
        <MessageSquareText aria-hidden="true" className="size-4" />
        Chat now
      </Button>
      {/* React passes a submit on to the form around this button, although the dialog is outside it. */}
      <div onSubmit={(event) => event.stopPropagation()} className="contents">
        <Modal
          open={open}
          onOpenChange={setOpen}
          title={`Chat with ${supplier.name}`}
          description={`Usually answers within ${supplier.responseTime}. Messages cannot be sent yet.`}
        >
          <ChatForm />
        </Modal>
      </div>
    </>
  );
}

function ChatForm() {
  return (
    <Form
      schema={chatSchema}
      defaultValues={{ message: "" }}
      mutation={useSendChatMessage()}
      submitLabel="Send message"
      sections={[{ fields: [{ name: "message", type: "textarea", label: "Your message" }] }]}
    />
  );
}
