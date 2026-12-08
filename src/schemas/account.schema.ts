// coding-standard: maintained
import { z } from "zod";
import { addressShape, checkAddress } from "@/schemas/address.schema";
import { checkPasswordsMatch, confirmPassword, newPassword } from "@/schemas/auth.schema";
import {
  destinationCountry,
  emailText,
  phoneText,
  requiredText,
  uploadedFile,
  verificationCode,
} from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

export const profileSchema = z.object({
  fullName: requiredText("Enter your name."),
  phone: phoneText,
});

const currentPassword = z.string().min(1, "Enter your current password.");

export const changeEmailSchema = z.object({ email: emailText, currentPassword });

export const changePasswordSchema = z
  .object({ currentPassword, password: newPassword, confirmPassword })
  .superRefine(checkPasswordsMatch);

/** The email address or the phone number of the account, which a code proves. */
export const contactKindSchema = z.object({ contact: z.enum(["email", "phone"]) });

export const contactCodeSchema = contactKindSchema.extend({ code: verificationCode });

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
  kind: z.enum(["address", "paymentMethod", "account", "session", "allSessions"]),
  id: z.string(),
});

export type ProfileDetails = z.infer<typeof profileSchema>;
export type ChangeEmailDetails = z.infer<typeof changeEmailSchema>;
export type ChangePasswordDetails = z.infer<typeof changePasswordSchema>;
export type ContactKind = z.infer<typeof contactKindSchema>;
export type ContactCodeDetails = z.infer<typeof contactCodeSchema>;
export type NotificationsDetails = z.infer<typeof notificationsSchema>;
export type SavedAddressDetails = z.infer<ReturnType<typeof createAddressSchema>>;
export type TaxDetails = z.infer<ReturnType<typeof createTaxSchema>>;
export type TaxFormDetails = z.infer<ReturnType<typeof createTaxFormSchema>>;
export type Removal = z.infer<typeof removalSchema>;
