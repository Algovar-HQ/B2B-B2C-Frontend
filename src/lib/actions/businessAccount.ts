// coding-standard: maintained
"use server";

import { authApi } from "@/lib/api/auth";
import { apiFailure } from "@/lib/apiFailure";
import { getMarkets } from "@/services/markets";
import {
  companySchema,
  createAccountSchema,
  type BusinessApplication,
} from "@/schemas/businessAccount.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

/**
 * Creates the account of the applicant, which sends a code to the email. Selling needs the `seller` role,
 * buying the `b2b_buyer` one; buying and selling start as a buyer.
 */
export async function registerBusinessAccount(
  input: BusinessApplication,
): Promise<FormResult<BusinessApplication>> {
  const schema = createAccountSchema(await getMarkets()).extend(companySchema.shape);
  const { fieldErrors } = validateForm(schema, input);
  if (fieldErrors) return { fieldErrors };
  const { email, password, fullName, news, terms, role } = schema.parse(input);
  try {
    await authApi.register({
      email,
      password,
      full_name: fullName,
      locale: "en",
      account_type: role === "sell" ? "seller" : "b2b_buyer",
      marketing_opt_in: news,
      terms_accepted: terms,
    });
    return {};
  } catch (error) {
    return apiFailure(error, { email: "email", password: "password", full_name: "fullName" });
  }
}
