// coding-standard: maintained
"use server";

import { getMarkets } from "@/services/markets";
import {
  companySchema,
  createContactSchema,
  type BusinessApplication,
} from "@/schemas/businessAccount.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

/** Only checks the application. Nothing is stored or sent until the account API exists. */
export async function applyForBusinessAccount(
  input: BusinessApplication,
): Promise<FormResult<BusinessApplication>> {
  const schema = createContactSchema(await getMarkets()).extend(companySchema.shape);
  const { fieldErrors } = validateForm(schema, input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "Your application was not sent. Business accounts are not available yet." };
}
