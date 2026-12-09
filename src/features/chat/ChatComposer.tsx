// coding-standard: maintained
"use client";

import { CircleX, Maximize2, Minimize2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type KeyboardEvent } from "react";
import { useFormContext, useFormState, useWatch } from "react-hook-form";
import { Form, FormFields, Tooltip } from "@/components/common";
import { Button, Text } from "@/components/ui";
import { useWriteChatMessage } from "@/hooks/use-chat";
import { cn } from "@/lib/utils";
import { chatSchema, type ChatDetails } from "@/schemas/chat.schema";
import { removeChatProduct, useChatStore } from "@/stores/chat.store";
import type { ChatContact } from "@/types/chat";
import ChatToolbar from "./ChatToolbar";
import { chatToolClassName } from "./chatToolClassName";

/** Enter sends, Shift and Enter starts a new line. */
function sendOnEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
  if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
  event.preventDefault();
  if (event.currentTarget.value.trim()) event.currentTarget.form?.requestSubmit();
}

/** Orange once there is something to send. Also puts the cursor in the box when the form starts. */
function SendButton() {
  const { setFocus } = useFormContext<ChatDetails>();
  const message = useWatch<ChatDetails, "message">({ name: "message" });
  const { isSubmitting } = useFormState();

  useEffect(() => setFocus("message"), [setFocus]);

  return (
    <Button
      type="submit"
      size="sm"
      disabled={!message?.trim() || isSubmitting}
      className="min-h-8 rounded-full px-5 disabled:bg-subtle disabled:opacity-100"
    >
      Send
    </Button>
  );
}

type ChatComposerProps = {
  contact: ChatContact;
  /** The box over the whole conversation, for a long message. */
  expanded: boolean;
  onExpand: (expanded: boolean) => void;
};

/** Bottom of a conversation: the product it is about, the tools and the message box. */
export default function ChatComposer({ contact, expanded, onExpand }: ChatComposerProps) {
  const product = useChatStore((state) => state.products[contact.slug]);
  // A new form after each message empties the box.
  const [sent, setSent] = useState(0);
  const write = useWriteChatMessage(contact.slug);

  return (
    <div className={cn("flex shrink-0 flex-col border-t border-border bg-surface", expanded && "min-h-0 flex-1")}>
      {product && !expanded && (
        <div className="flex items-center gap-3 border-b border-border px-4 py-2">
          <Image src={product.image} alt="" width={40} height={40} className="size-10 shrink-0 rounded-control bg-media object-cover" />
          <div className="min-w-0 flex-1">
            <Text size="xs" tone="muted" className="block truncate">
              Product <Text size="xs" className="text-foreground">{product.title}</Text>
            </Text>
            <Text size="xs" className="block truncate">
              <Text size="xs" strong>{product.price}</Text>
              <span aria-hidden="true" className="mx-2 text-border-strong">|</span>
              {product.moq}
            </Text>
          </div>
          <Tooltip content="Remove product">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Remove product from the message"
              onClick={() => removeChatProduct(contact.slug)}
              className={chatToolClassName}
            >
              <CircleX aria-hidden="true" className="size-5" />
            </Button>
          </Tooltip>
        </div>
      )}
      <Form key={sent} schema={chatSchema} defaultValues={{ message: "" }} mutation={write} onSuccess={() => setSent(sent + 1)}>
        <div className={cn("flex flex-col", expanded && "h-full")}>
          <ChatToolbar contact={contact} />
          <div className="relative mx-4 mb-4 flex flex-col rounded-xl bg-muted px-3 pt-2 pb-3">
            <FormFields
              schema={chatSchema}
              sections={[
                {
                  fields: [
                    {
                      name: "message",
                      type: "textarea",
                      label: `Message to ${contact.name}`,
                      hideLabel: true,
                      inputProps: {
                        placeholder: "Write your message",
                        onKeyDown: sendOnEnter,
                        className: cn(
                          "min-h-0 resize-none rounded-none border-0 bg-transparent p-0 pr-8 focus-visible:outline-none",
                          expanded ? "h-80" : "h-16",
                        ),
                      },
                    },
                  ],
                },
              ]}
            />
            <Tooltip content={expanded ? "Smaller box" : "Full-screen input"}>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={expanded ? "Make the message box smaller" : "Make the message box larger"}
                onClick={() => onExpand(!expanded)}
                className={cn(chatToolClassName, "absolute top-1 right-1")}
              >
                {expanded ? <Minimize2 aria-hidden="true" className="size-4" /> : <Maximize2 aria-hidden="true" className="size-4" />}
              </Button>
            </Tooltip>
            <div className="flex justify-end">
              <SendButton />
            </div>
          </div>
        </div>
      </Form>
    </div>
  );
}
