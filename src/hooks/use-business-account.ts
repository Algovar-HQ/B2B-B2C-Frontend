// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { applyForBusinessAccount, registerBusinessAccount } from "@/lib/actions/businessAccount";
import { callAction } from "@/lib/callAction";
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

/** `companySchema` drops the documents: they stay in the browser until a storage API exists. */
export const useRegisterBusinessAccount = (contact: ContactDetails) =>
  useMutation<FormResult, Error, VerificationDetails>({
    mutationFn: (details) =>
      callAction(registerBusinessAccount)({ ...contact, ...companySchema.parse(details) }),
  });

/** The password is not sent again: the account exists after the second step. */
export const useApplyForBusinessAccount = (
  { company, email, country, phone, news }: ContactDetails,
  details: VerificationDetails,
) =>
  useMutation<FormResult, Error, ApplicationCode>({
    mutationFn: ({ code }) =>
      callAction(applyForBusinessAccount)({
        company,
        email,
        country,
        phone,
        news,
        ...companySchema.parse(details),
        code,
      }),
  });
