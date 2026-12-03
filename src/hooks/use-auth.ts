// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { register, requestPasswordReset, signIn } from "@/lib/actions/auth";
import { callAction } from "@/lib/callAction";

export const useSignIn = () => useMutation({ mutationFn: callAction(signIn) });

export const useRegister = () => useMutation({ mutationFn: callAction(register) });

export const useRequestPasswordReset = () =>
  useMutation({ mutationFn: callAction(requestPasswordReset) });
