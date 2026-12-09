// coding-standard: maintained
import { z } from "zod";

export const chatSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Write a message.")
    .max(1000, "Use 1000 characters or fewer."),
});

/** Translation of the chat window, for received and for sent messages. */
export const chatTranslationSchema = z.object({ received: z.boolean(), sent: z.boolean() });

export type ChatDetails = z.infer<typeof chatSchema>;
export type ChatTranslationDetails = z.infer<typeof chatTranslationSchema>;
