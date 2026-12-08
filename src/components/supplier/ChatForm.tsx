// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSendChatMessage } from "@/hooks/queries/use-chat";
import { chatSchema } from "@/schemas/chat.schema";

/** Writes to a supplier or to our own team. Sending needs the chat API. */
export default function ChatForm() {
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
