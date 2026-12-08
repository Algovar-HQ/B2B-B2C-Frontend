// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import {
  register,
  requestPasswordReset,
  requestSignInCode,
  resendRegistrationCode,
  resetPassword,
  signIn,
  signInWithCode,
  signOut,
  verifyEmail,
} from "@/lib/actions/auth";
import { callAction } from "@/lib/callAction";

export const useSignIn = () => useMutation({ mutationFn: callAction(signIn) });

export const useRegister = () => useMutation({ mutationFn: callAction(register) });

export const useVerifyEmail = () => useMutation({ mutationFn: callAction(verifyEmail) });

export const useResendRegistrationCode = () =>
  useMutation({ mutationFn: callAction(resendRegistrationCode) });

export const useRequestPasswordReset = () =>
  useMutation({ mutationFn: callAction(requestPasswordReset) });

export const useResetPassword = () => useMutation({ mutationFn: callAction(resetPassword) });

export const useRequestSignInCode = () => useMutation({ mutationFn: callAction(requestSignInCode) });

export const useSignInWithCode = () => useMutation({ mutationFn: callAction(signInWithCode) });

export const useSignOut = () => useMutation({ mutationFn: callAction(signOut) });
