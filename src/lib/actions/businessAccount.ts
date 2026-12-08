// coding-standard: maintained
"use server";

import { getMarkets } from "@/services/markets";
import {
  applicationCodeSchema,
  companySchema,
  createAccountSchema,
  createContactSchema,
  type ApplicationCode,
  type BusinessApplication,
} from "@/schemas/businessAccount.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

// These only check the application. Nothing is stored or sent until the account API exists.

/** Creates the account of the applicant, which sends a code to the email. */
export async function registerBusinessAccount(
  input: BusinessApplication,
): Promise<FormResult<BusinessApplication>> {
  const schema = createAccountSchema(await getMarkets()).extend(companySchema.shape);
  const { fieldErrors } = validateForm(schema, input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "No account was created. Business accounts are not available yet." };
}

/** The code proves the email, then the company is sent for review. */
export async function applyForBusinessAccount(
  input: Omit<BusinessApplication, "password" | "confirmPassword"> & ApplicationCode,
): Promise<FormResult<ApplicationCode>> {
  const schema = createContactSchema(await getMarkets())
    .extend(companySchema.shape)
    .extend(applicationCodeSchema.shape);
  const { fieldErrors } = validateForm(schema, input);
  // The code is the only field of the last step: the others were checked in the steps before.
  if (fieldErrors?.code) return { fieldErrors: { code: fieldErrors.code } };
  if (fieldErrors) return { error: "Some details of the application are missing. Start again." };
  return { error: "Your application was not sent. Business accounts are not available yet." };
}
