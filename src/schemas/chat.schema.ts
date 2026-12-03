// coding-standard: maintained
import { z } from "zod";

export const chatSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Write a message.")
    .max(1000, "Use 1000 characters or fewer."),
});

export type ChatDetails = z.infer<typeof chatSchema>;
