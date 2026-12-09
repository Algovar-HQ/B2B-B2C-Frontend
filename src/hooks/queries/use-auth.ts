// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { authApi, type AuthResponse } from "@/lib/api/auth";
import { endSession, saveSession } from "@/lib/api-client";
import { ActionError } from "@/lib/callAction";
import type {
  CodeRecipient,
  CodeSignInDetails,
  ForgotPasswordDetails,
  RegisterDetails,
  ResetPasswordDetails,
  SignInDetails,
  VerifyEmailDetails,
} from "@/schemas/auth.schema";
import type { FormResult } from "@/types/form";

/** Keeps the session. The page shows the result, so there is no notification. */
function startSession(answer: AuthResponse): FormResult {
  // Two-step sign-in is not offered yet (P1 in the PRD).
  if (answer?.mfa_required) {
    throw new ActionError({
      error: "This account uses two-step sign-in, which this site does not offer yet.",
    });
  }
  const token = answer?.tokens?.access_token;
  if (!token) throw new ActionError({ error: "You could not be signed in. Try again." });
  saveSession(token);
  return {};
}

export const useSignIn = () =>
  useMutation<FormResult, Error, SignInDetails>({
    mutationFn: async (input) => startSession(await authApi.login(input)),
  });

export const useRegister = () =>
  useMutation<FormResult, Error, RegisterDetails>({
    mutationFn: ({ fullName, email, phone, password, referralCode, news, terms }) =>
      authApi.register({
        email,
        password,
        full_name: fullName,
        phone: phone || undefined,
        locale: "en",
        account_type: "customer",
        marketing_opt_in: news,
        terms_accepted: terms,
        referral_code: referralCode || undefined,
      }),
  });

export const useVerifyEmail = () =>
  useMutation<FormResult, Error, VerifyEmailDetails>({
    mutationFn: async (input) => startSession(await authApi.verifyRegistration(input)),
  });

export const useResendRegistrationCode = () =>
  useMutation<FormResult, Error, Pick<VerifyEmailDetails, "email">>({
    mutationFn: authApi.resendRegistrationCode,
  });

export const useRequestPasswordReset = () =>
  useMutation<FormResult, Error, ForgotPasswordDetails>({ mutationFn: authApi.forgotPassword });

/** Every device is signed out after it, this one too. */
export const useResetPassword = () =>
  useMutation<FormResult, Error, ResetPasswordDetails>({
    mutationFn: ({ email, code, password }) =>
      authApi.resetPassword({ email, code, new_password: password }),
    onSuccess: endSession,
  });

export const useRequestSignInCode = () =>
  useMutation<FormResult, Error, CodeRecipient>({
    mutationFn: ({ channel, identifier }) =>
      authApi.requestCode({ channel, purpose: "login", identifier }),
  });

export const useSignInWithCode = () =>
  useMutation<FormResult, Error, CodeSignInDetails>({
    mutationFn: async ({ channel, identifier, code }) =>
      startSession(await authApi.verifyCode({ channel, purpose: "login", identifier, code })),
  });

/** Ends the session in this browser even when the backend cannot end it, such as after it expired. */
export const useSignOut = () =>
  useMutation<FormResult, Error, void>({
    mutationFn: () =>
      authApi
        .logout()
        .catch(() => ({}))
        .finally(endSession),
  });
