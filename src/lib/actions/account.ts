// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { HISTORY_COOKIE } from "@/lib/historyCookie";
import { getMarkets } from "@/services/markets";
import {
  changeEmailSchema,
  changePasswordSchema,
  contactCodeSchema,
  contactKindSchema,
  createAddressSchema,
  createTaxSchema,
  notificationsSchema,
  profileSchema,
  removalSchema,
  type ChangeEmailDetails,
  type ChangePasswordDetails,
  type ContactCodeDetails,
  type ContactKind,
  type NotificationsDetails,
  type ProfileDetails,
  type Removal,
  type SavedAddressDetails,
  type TaxDetails,
} from "@/schemas/account.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

// These only check the input until the account API exists. Nothing is stored or sent.
const notSaved = { error: "Nothing was changed. Accounts are not available yet." };

export async function saveProfile(input: ProfileDetails): Promise<FormResult<ProfileDetails>> {
  const { fieldErrors } = validateForm(profileSchema, input);
  return fieldErrors ? { fieldErrors } : notSaved;
}

export async function changeEmail(
  input: ChangeEmailDetails,
): Promise<FormResult<ChangeEmailDetails>> {
  const { fieldErrors } = validateForm(changeEmailSchema, input);
  return fieldErrors ? { fieldErrors } : notSaved;
}

export async function changePassword(
  input: ChangePasswordDetails,
): Promise<FormResult<ChangePasswordDetails>> {
  const { fieldErrors } = validateForm(changePasswordSchema, input);
  return fieldErrors ? { fieldErrors } : notSaved;
}

export async function requestContactCode(input: ContactKind): Promise<FormResult> {
  return contactKindSchema.safeParse(input).success
    ? { error: "No code was sent. Accounts are not available yet." }
    : { error: "This contact is not available." };
}

export async function verifyContact(
  input: ContactCodeDetails,
): Promise<FormResult<ContactCodeDetails>> {
  const { fieldErrors } = validateForm(contactCodeSchema, input);
  return fieldErrors ? { fieldErrors } : notSaved;
}

export async function saveNotifications(
  input: NotificationsDetails,
): Promise<FormResult<NotificationsDetails>> {
  const { fieldErrors } = validateForm(notificationsSchema, input);
  return fieldErrors ? { fieldErrors } : notSaved;
}

export async function saveAddress(
  input: SavedAddressDetails,
): Promise<FormResult<SavedAddressDetails>> {
  const { fieldErrors } = validateForm(createAddressSchema(await getMarkets()), input);
  return fieldErrors ? { fieldErrors } : notSaved;
}

export async function saveTaxDetails(input: TaxDetails): Promise<FormResult<TaxDetails>> {
  const { fieldErrors } = validateForm(createTaxSchema(await getMarkets()), input);
  return fieldErrors ? { fieldErrors } : notSaved;
}

export async function removeFromAccount(input: Removal): Promise<FormResult> {
  return removalSchema.safeParse(input).success ? notSaved : { error: "This item is not available." };
}

export async function clearHistory(): Promise<FormResult> {
  (await cookies()).delete(HISTORY_COOKIE);
  return { message: "Browsing history cleared" };
}
