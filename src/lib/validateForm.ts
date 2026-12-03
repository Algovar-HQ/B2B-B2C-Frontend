// coding-standard: maintained
import { z } from "zod";
import type { FormResult } from "@/types/form";

/** Runs a form schema on the server. `fieldErrors` is only set when the input is invalid. */
export function validateForm<Values>(schema: z.ZodType<Values>, input: unknown): FormResult<Values> {
  const parsed = schema.safeParse(input);
  return parsed.success
    ? {}
    : { fieldErrors: z.flattenError(parsed.error).fieldErrors as FormResult<Values>["fieldErrors"] };
}
