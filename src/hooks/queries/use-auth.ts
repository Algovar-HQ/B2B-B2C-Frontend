// coding-standard: maintained
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi, type AuthResponse } from "@/lib/api/auth";
import { endSession, saveSession } from "@/lib/api-client";
import { ActionError } from "@/lib/callAction";
import { sanitize } from "@/lib/utils";
import type {
  CodeRecipient,
  CodeSignInDetails,
  ForgotPasswordDetails,
  RegisterDetails,
  ResetPasswordDetails,
  SignInDetails,
  TwoStepSignInDetails,
  VerifyEmailDetails,
} from "@/schemas/auth.schema";
import { forgetChat } from "@/stores/chat.store";
import type { FormResult } from "@/types/form";

/** A sign-in: done, or `mfaToken` asks for the code of the authenticator app first. */
export type SignInResult = FormResult & { mfaToken?: string };

/** Keeps the session. The page shows the result, so there is no notification. */
export function startSession(answer: AuthResponse): SignInResult {
  const mfaToken = sanitize(answer)?.mfa_token;
  if (answer?.mfa_required && mfaToken) return { mfaToken };
  const { access_token, refresh_token } = sanitize(answer?.tokens);
  if (!access_token || !refresh_token) {
    throw new ActionError({ error: "You could not be signed in. Try again." });
  }
  saveSession({ access_token, refresh_token });
  return {};
}

/**
 * Reads everything again from the start when the session starts or ends, such as the name in the
 * header, and forgets what was written in the chat window: nothing may show for another account.
 */
export function useClearReads() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.resetQueries();
    forgetChat();
  };
}

export const useSignIn = () => {
  const clearReads = useClearReads();
  return useMutation<SignInResult, Error, SignInDetails>({
    mutationFn: async (input) => startSession(await authApi.login(input)),
    onSuccess: clearReads,
  });
};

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

export const useVerifyEmail = () => {
  const clearReads = useClearReads();
  return useMutation<FormResult, Error, VerifyEmailDetails>({
    mutationFn: async (input) => startSession(await authApi.verifyRegistration(input)),
    onSuccess: clearReads,
  });
};

export const useResendRegistrationCode = () =>
  useMutation<FormResult, Error, Pick<VerifyEmailDetails, "email">>({
    mutationFn: authApi.resendRegistrationCode,
  });

export const useRequestPasswordReset = () =>
  useMutation<FormResult, Error, ForgotPasswordDetails>({ mutationFn: authApi.forgotPassword });

/** Every device is signed out after it, this one too. */
export const useResetPassword = () => {
  const clearReads = useClearReads();
  return useMutation<FormResult, Error, ResetPasswordDetails>({
    mutationFn: ({ email, code, password }) =>
      authApi.resetPassword({ email, code, new_password: password }),
    onSuccess: () => {
      endSession();
      clearReads();
    },
  });
};

export const useRequestSignInCode = () =>
  useMutation<FormResult, Error, CodeRecipient>({
    mutationFn: ({ channel, identifier }) =>
      authApi.requestCode({ channel, purpose: "login", identifier }),
  });

export const useSignInWithCode = () => {
  const clearReads = useClearReads();
  return useMutation<SignInResult, Error, CodeSignInDetails>({
    mutationFn: async ({ channel, identifier, code }) =>
      startSession(await authApi.verifyCode({ channel, purpose: "login", identifier, code })),
    onSuccess: clearReads,
  });
};

/** Second step of a sign-in that answered with `mfaToken`. */
export const useVerifyTwoStep = (mfaToken: string) => {
  const clearReads = useClearReads();
  return useMutation<SignInResult, Error, TwoStepSignInDetails>({
    mutationFn: async ({ code }) =>
      startSession(await authApi.verifyTwoStep({ mfa_token: mfaToken, code })),
    onSuccess: clearReads,
  });
};

/** Ends the session in this browser even when the backend cannot end it, such as after it expired. */
export const useSignOut = () => {
  const clearReads = useClearReads();
  return useMutation<FormResult, Error, void>({
    mutationFn: () =>
      authApi
        .logout()
        .catch(() => ({}))
        .finally(() => {
          endSession();
          clearReads();
        }),
  });
};
