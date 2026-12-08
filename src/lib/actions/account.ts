// coding-standard: maintained
"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { authApi } from "@/lib/api/auth";
import { usersApi } from "@/lib/api/users";
import { apiFailure } from "@/lib/apiFailure";
import { HISTORY_COOKIE } from "@/lib/historyCookie";
import { clearSession, getAccessToken, saveSessionName } from "@/lib/session";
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

// The writes without an endpoint in the backend only check the input. Nothing is stored or sent.
const notSaved = { error: "Nothing was changed. This is not available yet." };

// The backend checks the token of every call; this only saves a call that cannot work.
const signedOut = { error: "Your session ended. Sign in again." };

export async function saveProfile(input: ProfileDetails): Promise<FormResult<ProfileDetails>> {
  const { fieldErrors } = validateForm(profileSchema, input);
  if (fieldErrors) return { fieldErrors };
  if (!(await getAccessToken())) return signedOut;
  const { fullName, phone } = profileSchema.parse(input);
  try {
    const user = await usersApi.updateMe({ full_name: fullName, phone });
    await saveSessionName(user?.full_name ?? fullName);
    refresh();
    return { message: "Profile saved" };
  } catch (error) {
    return apiFailure(error, { full_name: "fullName", phone: "phone" });
  }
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
  if (fieldErrors) return { fieldErrors };
  if (!(await getAccessToken())) return signedOut;
  const { currentPassword, password } = changePasswordSchema.parse(input);
  try {
    await authApi.changePassword({ current_password: currentPassword, new_password: password });
    refresh();
    return { message: "Password changed. Your other devices are signed out." };
  } catch (error) {
    return apiFailure(error, { current_password: "currentPassword", new_password: "password" });
  }
}

export async function requestContactCode(input: ContactKind): Promise<FormResult> {
  const parsed = contactKindSchema.safeParse(input);
  if (!parsed.success) return { error: "This contact is not available." };
  if (!(await getAccessToken())) return signedOut;
  try {
    await authApi.requestContactCode(parsed.data.contact);
    return { message: "We sent a code." };
  } catch (error) {
    return apiFailure(error);
  }
}

export async function verifyContact(
  input: ContactCodeDetails,
): Promise<FormResult<ContactCodeDetails>> {
  const { fieldErrors } = validateForm(contactCodeSchema, input);
  if (fieldErrors) return { fieldErrors };
  if (!(await getAccessToken())) return signedOut;
  const { contact, code } = contactCodeSchema.parse(input);
  try {
    await authApi.confirmContact(contact, code);
    refresh();
    return { message: contact === "email" ? "Email verified" : "Phone number verified" };
  } catch (error) {
    return apiFailure(error, { code: "code" });
  }
}

export async function saveNotifications(
  input: NotificationsDetails,
): Promise<FormResult<NotificationsDetails>> {
  const { fieldErrors } = validateForm(notificationsSchema, input);
  if (fieldErrors) return { fieldErrors };
  if (!(await getAccessToken())) return signedOut;
  try {
    await usersApi.updateMe({ marketing_opt_in: notificationsSchema.parse(input).offers });
    refresh();
    return { message: "Email settings saved" };
  } catch (error) {
    return apiFailure(error);
  }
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

/** Signed-in devices go through the API; the other kinds have no endpoint yet. */
export async function removeFromAccount(input: Removal): Promise<FormResult> {
  const parsed = removalSchema.safeParse(input);
  if (!parsed.success) return { error: "This item is not available." };
  const { kind, id } = parsed.data;
  if (kind !== "session" && kind !== "allSessions") return notSaved;
  if (!(await getAccessToken())) return signedOut;
  try {
    if (kind === "session") {
      await authApi.revokeSession(id);
      refresh();
      return { message: "The device is signed out." };
    }
    await authApi.logoutAll();
    // Cookies changed, so the page reloads and the proxy sends this browser to sign in.
    await clearSession();
    return { message: "Every device is signed out." };
  } catch (error) {
    return apiFailure(error);
  }
}

export async function clearHistory(): Promise<FormResult> {
  (await cookies()).delete(HISTORY_COOKIE);
  return { message: "Browsing history cleared" };
}
