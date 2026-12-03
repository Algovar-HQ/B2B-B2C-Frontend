// coding-standard: maintained
import { z } from "zod";

export const aiModeSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(10, "Describe what you need in at least 10 characters.")
    .max(1000, "Use 1000 characters or fewer."),
});

export type AiModeDetails = z.infer<typeof aiModeSchema>;
