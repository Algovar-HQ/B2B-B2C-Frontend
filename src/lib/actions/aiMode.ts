// coding-standard: maintained
"use server";

import { aiModeSchema, type AiModeDetails } from "@/schemas/sourcing.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

/** Only checks the prompt. No AI service is connected. */
export async function askAiMode(input: AiModeDetails): Promise<FormResult<AiModeDetails>> {
  const { fieldErrors } = validateForm(aiModeSchema, input);
  return fieldErrors ? { fieldErrors } : { error: "AI Mode is not available yet. Use the search above." };
}
