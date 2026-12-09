// coding-standard: maintained
import { z } from "zod";
import { addressShape, checkAddress } from "@/schemas/address.schema";
import {
  checkPasswordsMatch,
  confirmPassword,
  enteredPassword,
  fullName,
  newPassword,
  twoStepCode,
} from "@/schemas/auth.schema";
import {
  destinationCountry,
  emailText,
  optionalPhoneText,
  phoneText,
  requiredText,
  uploadedFile,
  verificationCode,
} from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

/** Two-letter code of a country picked from the list, or nothing. */
const countryCode = z.string().regex(/^(?:[A-Z]{2})?$/, "Choose a country from the list.");

export const profileSchema = z.object({
  fullName,
  phone: optionalPhoneText,
  country: countryCode,
  phoneCountry: countryCode,
  timeZone: z.string().max(64, "Choose a time zone from the list."),
});

const currentPassword = enteredPassword("Enter your current password.");

export const changeEmailSchema = z.object({ email: emailText, currentPassword });

export const changePasswordSchema = z
  .object({ currentPassword, password: newPassword, confirmPassword })
  .superRefine(checkPasswordsMatch);

/** The email address or the phone number of the account, which a code proves. */
export const contactKindSchema = z.object({ contact: z.enum(["email", "phone"]) });

export const contactCodeSchema = contactKindSchema.extend({ code: verificationCode });

/** The first code of the authenticator app turns two-step sign-in on. */
export const twoStepOnSchema = z.object({ code: verificationCode });

/** A code of the app or a backup code, and the password, turn it off. */
export const twoStepOffSchema = z.object({ code: twoStepCode, currentPassword });

/** Emails about orders always come: they are part of the order. */
export const notificationsSchema = z.object({
  messages: z.boolean(),
  quotes: z.boolean(),
  offers: z.boolean(),
});

export const createAddressSchema = (markets: Market[]) =>
  z
    .object({
      ...addressShape,
      phone: phoneText,
      defaultShipping: z.boolean(),
      defaultBilling: z.boolean(),
    })
    .superRefine(checkAddress(markets));

export const createTaxSchema = (markets: Market[]) =>
  z.object({
    country: destinationCountry(markets, "Choose the country of the tax ID."),
    registeredName: requiredText("Enter the name the tax ID is registered to."),
    taxId: requiredText("Enter the tax ID."),
  });

/** The form also takes the certificate, which the Server Action never gets. */
export const createTaxFormSchema = (markets: Market[]) =>
  createTaxSchema(markets).extend({
    certificate: uploadedFile(
      ["application/pdf", "image/jpeg", "image/png"],
      "Choose a PDF, JPG or PNG file.",
    ).optional(),
  });

/** What can be removed from the account. */
export const removalSchema = z.object({
  kind: z.enum(["address", "paymentMethod", "account"]),
  id: z.string(),
});

export type ProfileDetails = z.infer<typeof profileSchema>;
export type ChangeEmailDetails = z.infer<typeof changeEmailSchema>;
export type ChangePasswordDetails = z.infer<typeof changePasswordSchema>;
export type ContactKind = z.infer<typeof contactKindSchema>;
export type ContactCodeDetails = z.infer<typeof contactCodeSchema>;
export type TwoStepOnDetails = z.infer<typeof twoStepOnSchema>;
export type TwoStepOffDetails = z.infer<typeof twoStepOffSchema>;
export type NotificationsDetails = z.infer<typeof notificationsSchema>;
export type SavedAddressDetails = z.infer<ReturnType<typeof createAddressSchema>>;
export type TaxDetails = z.infer<ReturnType<typeof createTaxSchema>>;
export type TaxFormDetails = z.infer<ReturnType<typeof createTaxFormSchema>>;
export type Removal = z.infer<typeof removalSchema>;
