// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { applyForBusinessAccount } from "@/lib/actions/businessAccount";
import { callAction } from "@/lib/callAction";
import {
  companySchema,
  type ContactDetails,
  type VerificationDetails,
} from "@/schemas/businessAccount.schema";
import type { FormResult } from "@/types/form";

/** The first step sends nothing. Its answers go with the second one. */
export const useBusinessContact = () =>
  useMutation<FormResult, Error, ContactDetails>({ mutationFn: async () => ({}) });

/** `companySchema` drops the documents: they stay in the browser until a storage API exists. */
export const useApplyForBusinessAccount = (contact: ContactDetails) =>
  useMutation<FormResult, Error, VerificationDetails>({
    mutationFn: (details) =>
      callAction(applyForBusinessAccount)({ ...contact, ...companySchema.parse(details) }),
  });
