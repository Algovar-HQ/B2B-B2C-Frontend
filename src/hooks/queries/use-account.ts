// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import {
  changeEmail,
  changePassword,
  clearHistory,
  removeFromAccount,
  requestContactCode,
  saveAddress,
  saveNotifications,
  saveProfile,
  saveTaxDetails,
  verifyContact,
} from "@/lib/actions/account";
import { callAction } from "@/lib/callAction";
import type { TaxFormDetails } from "@/schemas/account.schema";
import type { FormResult } from "@/types/form";

export const useSaveProfile = () => useMutation({ mutationFn: callAction(saveProfile) });

export const useChangeEmail = () => useMutation({ mutationFn: callAction(changeEmail) });

export const useChangePassword = () => useMutation({ mutationFn: callAction(changePassword) });

export const useRequestContactCode = () =>
  useMutation({ mutationFn: callAction(requestContactCode) });

export const useVerifyContact = () => useMutation({ mutationFn: callAction(verifyContact) });

export const useSaveNotifications = () =>
  useMutation({ mutationFn: callAction(saveNotifications) });

export const useSaveAddress = () => useMutation({ mutationFn: callAction(saveAddress) });

/** The certificate stays in the browser until a storage API exists. */
export const useSaveTaxDetails = () =>
  useMutation<FormResult, Error, TaxFormDetails>({
    mutationFn: ({ country, registeredName, taxId }) =>
      callAction(saveTaxDetails)({ country, registeredName, taxId }),
  });

export const useRemoveFromAccount = () =>
  useMutation({ mutationFn: callAction(removeFromAccount) });

export const useClearHistory = () => useMutation({ mutationFn: callAction(clearHistory) });
