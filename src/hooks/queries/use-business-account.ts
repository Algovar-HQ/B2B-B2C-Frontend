// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { useRef } from "react";
import { verifyEmail } from "@/lib/actions/auth";
import { registerBusinessAccount } from "@/lib/actions/businessAccount";
import { ActionError, callAction } from "@/lib/callAction";
import {
  companySchema,
  type ApplicationCode,
  type ContactDetails,
  type VerificationDetails,
} from "@/schemas/businessAccount.schema";
import type { FormResult } from "@/types/form";

/** The first step sends nothing. Its answers go with the second one. */
export const useBusinessContact = () =>
  useMutation<FormResult, Error, ContactDetails>({ mutationFn: async () => ({}) });

/** `companySchema` drops the documents: they go with the last step. */
export const useRegisterBusinessAccount = (contact: ContactDetails) =>
  useMutation<FormResult, Error, VerificationDetails>({
    mutationFn: (details) =>
      callAction(registerBusinessAccount)({ ...contact, ...companySchema.parse(details) }),
  });

/**
 * The code signs the new account in, then the company and its documents go to a Route Handler as multipart.
 * The password is not sent again. A second try after a failed upload skips the used code.
 */
export function useApplyForBusinessAccount(
  { company, email, country, phone, news }: ContactDetails,
  details: VerificationDetails,
) {
  const signedIn = useRef(false);

  return useMutation<FormResult, Error, ApplicationCode>({
    mutationFn: async ({ code }) => {
      if (!signedIn.current) {
        await callAction(verifyEmail)({ email, code });
        signedIn.current = true;
      }
      const body = new FormData();
      Object.entries({ company, email, country, phone, news, ...details }).forEach(([key, value]) => {
        if (value !== undefined) body.append(key, value instanceof File ? value : String(value));
      });
      const response = await fetch("/api/business-application", { method: "POST", body });
      const result: FormResult = await response.json();
      if (!response.ok) throw new ActionError(result);
      return result;
    },
  });
}
