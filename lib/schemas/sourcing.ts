// coding-standard: maintained
import { z } from "zod";

const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const aiModeSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(10, "Describe what you need in at least 10 characters.")
    .max(1000, "Use 1000 characters or fewer."),
});

export type AiModeDetails = z.infer<typeof aiModeSchema>;

export const createUploadSchema = (mimeTypes: string[], typeMessage: string) =>
  z.object({
    file: z
      .file("Choose a file.")
      .max(MAX_FILE_BYTES, "Choose a file of 5 MB or less.")
      .mime(mimeTypes, typeMessage),
  });
