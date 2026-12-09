// coding-standard: maintained
"use client";

import { Languages } from "lucide-react";
import { useState } from "react";
import { Form, Modal, Tooltip } from "@/components/common";
import { Button, Paragraph } from "@/components/ui";
import { useSaveChatTranslation } from "@/hooks/use-chat";
import { chatTranslationSchema } from "@/schemas/chat.schema";
import { useChatStore } from "@/stores/chat.store";
import { chatToolClassName } from "./chatToolClassName";

/** Whether received and sent messages are translated. Only English is offered until other languages exist. */
export default function TranslationSettings() {
  const [open, setOpen] = useState(false);
  const translation = useChatStore((state) => state.translation);

  return (
    // React passes a submit on to the message form around this dialog, although the dialog is outside it.
    <div onSubmit={(event) => event.stopPropagation()} className="contents">
      <Modal
        open={open}
        onOpenChange={setOpen}
        trigger={
          <Tooltip content="Translation">
            <Button variant="ghost" size="icon-sm" aria-label="Translation settings" className={chatToolClassName}>
              <Languages aria-hidden="true" className="size-5" />
            </Button>
          </Tooltip>
        }
        title="Translation settings"
      >
        <Paragraph tone="muted" className="mb-4">
          Received messages are translated into English, and yours into the language of the contact.
        </Paragraph>
        <Form
          schema={chatTranslationSchema}
          defaultValues={translation}
          mutation={useSaveChatTranslation()}
          onSuccess={() => setOpen(false)}
          submitLabel="Save and apply"
          sections={[
            {
              fields: [
                { name: "received", type: "checkbox", label: "Translate the messages I receive into English" },
                { name: "sent", type: "checkbox", label: "Translate my messages into the contact's language" },
              ],
            },
          ]}
        />
      </Modal>
    </div>
  );
}
