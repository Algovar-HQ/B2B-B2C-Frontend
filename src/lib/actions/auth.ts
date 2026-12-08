// coding-standard: maintained
"use server";

import { authApi, type AuthResponse } from "@/lib/api/auth";
import { apiFailure } from "@/lib/apiFailure";
import { clearSession, getRefreshToken, saveSession } from "@/lib/session";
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

const codeSent = { message: "We sent a new code." };

/** Stores the tokens of a sign-in answer. Returns why it failed, or nothing. */
async function startSession(answer: AuthResponse) {
  const tokens = answer?.tokens;
  if (!tokens) {
    return answer?.mfa_required
      ? "This account uses two-step sign-in, which this site does not offer yet."
      : "Signing in did not work. Try again.";
  }
  await saveSession(tokens, answer?.user?.full_name ?? "");
}

/** Phone numbers go without spaces, brackets or dashes. */
const identifierOf = ({ channel, identifier }: CodeRecipient) =>
  channel === "phone" ? identifier.replace(/[\s()-]/g, "") : identifier;

export async function signIn(input: SignInDetails): Promise<FormResult<SignInDetails>> {
  const { fieldErrors } = validateForm(signInSchema, input);
  if (fieldErrors) return { fieldErrors };
  try {
    const failed = await startSession(await authApi.login(signInSchema.parse(input)));
    return failed ? { error: failed } : {};
  } catch (error) {
    return apiFailure(error, { email: "email", password: "password" });
  }
}

/** Sends the code that finishes registering. The account exists only after it. */
export async function register(input: RegisterDetails): Promise<FormResult<RegisterDetails>> {
  const { fieldErrors } = validateForm(registerSchema, input);
  if (fieldErrors) return { fieldErrors };
  const { email, password, fullName, news, terms } = registerSchema.parse(input);
  try {
    await authApi.register({
      email,
      password,
      full_name: fullName,
      locale: "en",
      account_type: "customer",
      marketing_opt_in: news,
      terms_accepted: terms,
    });
    return {};
  } catch (error) {
    return apiFailure(error, { email: "email", password: "password", full_name: "fullName" });
  }
}

export async function verifyEmail(
  input: VerifyEmailDetails,
): Promise<FormResult<VerifyEmailDetails>> {
  const { fieldErrors } = validateForm(verifyEmailSchema, input);
  if (fieldErrors) return { fieldErrors };
  try {
    const failed = await startSession(
      await authApi.verifyRegistration(verifyEmailSchema.parse(input)),
    );
    return failed ? { error: failed } : { message: "Your account is ready." };
  } catch (error) {
    return apiFailure(error, { code: "code" });
  }
}

export async function resendRegistrationCode(
  input: Pick<VerifyEmailDetails, "email">,
): Promise<FormResult> {
  const schema = verifyEmailSchema.pick({ email: true });
  const { fieldErrors } = validateForm(schema, input);
  if (fieldErrors) return { fieldErrors };
  try {
    await authApi.resendRegistration(schema.parse(input));
    return codeSent;
  } catch (error) {
    return apiFailure(error);
  }
}

/** The next page says where the code went. */
export async function requestPasswordReset(
  input: ForgotPasswordDetails,
): Promise<FormResult<ForgotPasswordDetails>> {
  const { fieldErrors } = validateForm(forgotPasswordSchema, input);
  if (fieldErrors) return { fieldErrors };
  try {
    await authApi.forgotPassword(forgotPasswordSchema.parse(input));
    return {};
  } catch (error) {
    return apiFailure(error, { email: "email" });
  }
}

/** The backend signs out every device, this one too. */
export async function resetPassword(
  input: ResetPasswordDetails,
): Promise<FormResult<ResetPasswordDetails>> {
  const { fieldErrors } = validateForm(resetPasswordSchema, input);
  if (fieldErrors) return { fieldErrors };
  const { email, code, password } = resetPasswordSchema.parse(input);
  try {
    await authApi.resetPassword({ email, code, new_password: password });
    await clearSession();
    return { message: "Password changed. Sign in with your new password." };
  } catch (error) {
    return apiFailure(error, { code: "code", new_password: "password" });
  }
}

export async function requestSignInCode(input: CodeRecipient): Promise<FormResult<CodeRecipient>> {
  const { fieldErrors } = validateForm(codeRecipientSchema, input);
  if (fieldErrors) return { fieldErrors };
  const recipient = codeRecipientSchema.parse(input);
  try {
    await authApi.requestSignInCode({ channel: recipient.channel, identifier: identifierOf(recipient) });
    return codeSent;
  } catch (error) {
    return apiFailure(error, { identifier: "identifier" });
  }
}

export async function signInWithCode(
  input: CodeSignInDetails,
): Promise<FormResult<CodeSignInDetails>> {
  const { fieldErrors } = validateForm(codeSignInSchema, input);
  if (fieldErrors) return { fieldErrors };
  const details = codeSignInSchema.parse(input);
  try {
    const failed = await startSession(
      await authApi.signInWithCode({
        channel: details.channel,
        identifier: identifierOf(details),
        code: details.code,
      }),
    );
    return failed ? { error: failed } : {};
  } catch (error) {
    return apiFailure(error, { identifier: "identifier", code: "code" });
  }
}

/** This browser is signed out even when the backend cannot be reached. */
export async function signOut(): Promise<FormResult> {
  try {
    await authApi.logout({ refresh_token: await getRefreshToken() });
  } catch {
    // The session ends here anyway; the backend lets the refresh token expire.
  }
  await clearSession();
  return {};
}
