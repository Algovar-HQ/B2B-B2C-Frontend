// coding-standard: maintained
"use server";

import {
  forgotPasswordSchema,
  registerSchema,
  signInSchema,
  type ForgotPasswordDetails,
  type RegisterDetails,
  type SignInDetails,
} from "@/schemas/auth.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

// These only check the input until the auth API exists. Nothing is stored or sent.

export async function signIn(input: SignInDetails): Promise<FormResult<SignInDetails>> {
  const { fieldErrors } = validateForm(signInSchema, input);
  return fieldErrors ? { fieldErrors } : { error: "Signing in is not available yet." };
}

export async function register(input: RegisterDetails): Promise<FormResult<RegisterDetails>> {
  const { fieldErrors } = validateForm(registerSchema, input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "No account was created. Registration is not available yet." };
}

export async function requestPasswordReset(
  input: ForgotPasswordDetails,
): Promise<FormResult<ForgotPasswordDetails>> {
  const { fieldErrors } = validateForm(forgotPasswordSchema, input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "No email was sent. Password reset is not available yet." };
}
