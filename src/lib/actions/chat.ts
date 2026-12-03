// coding-standard: maintained
"use server";

import { chatSchema, type ChatDetails } from "@/schemas/chat.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

/** Only checks the message. No chat service is connected. */
export async function sendChatMessage(input: ChatDetails): Promise<FormResult<ChatDetails>> {
  const { fieldErrors } = validateForm(chatSchema, input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "Your message was not sent. Chat is not available yet." };
}
