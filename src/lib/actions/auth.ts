// coding-standard: maintained
"use server";

import {
  codeRecipientSchema,
  codeSignInSchema,
  forgotPasswordSchema,
  registerSchema,
  resetPasswordSchema,
  signInSchema,
  verifyEmailSchema,
  type CodeRecipient,
  type CodeSignInDetails,
  type ForgotPasswordDetails,
  type RegisterDetails,
  type ResetPasswordDetails,
  type SignInDetails,
  type VerifyEmailDetails,
} from "@/schemas/auth.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

// These only check the input until the auth API exists. Nothing is stored or sent.
const noCodeSent = { error: "No code was sent. Accounts are not available yet." };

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

export async function verifyEmail(
  input: VerifyEmailDetails,
): Promise<FormResult<VerifyEmailDetails>> {
  const { fieldErrors } = validateForm(verifyEmailSchema, input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "No account was created. Registration is not available yet." };
}

export async function resendRegistrationCode(
  input: Pick<VerifyEmailDetails, "email">,
): Promise<FormResult> {
  const { fieldErrors } = validateForm(verifyEmailSchema.pick({ email: true }), input);
  return fieldErrors ? { fieldErrors } : noCodeSent;
}

export async function requestPasswordReset(
  input: ForgotPasswordDetails,
): Promise<FormResult<ForgotPasswordDetails>> {
  const { fieldErrors } = validateForm(forgotPasswordSchema, input);
  return fieldErrors ? { fieldErrors } : noCodeSent;
}

export async function resetPassword(
  input: ResetPasswordDetails,
): Promise<FormResult<ResetPasswordDetails>> {
  const { fieldErrors } = validateForm(resetPasswordSchema, input);
  return fieldErrors
    ? { fieldErrors }
    : { error: "Your password was not changed. Password reset is not available yet." };
}

export async function requestSignInCode(input: CodeRecipient): Promise<FormResult<CodeRecipient>> {
  const { fieldErrors } = validateForm(codeRecipientSchema, input);
  return fieldErrors ? { fieldErrors } : noCodeSent;
}

export async function signInWithCode(
  input: CodeSignInDetails,
): Promise<FormResult<CodeSignInDetails>> {
  const { fieldErrors } = validateForm(codeSignInSchema, input);
  return fieldErrors ? { fieldErrors } : { error: "Signing in is not available yet." };
}

export async function signOut(): Promise<FormResult> {
  return { error: "Signing out is not available yet." };
}
