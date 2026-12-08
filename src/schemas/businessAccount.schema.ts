// coding-standard: maintained
import { z } from "zod";
import { checkPasswordsMatch, confirmPassword, newPassword } from "@/schemas/auth.schema";
import {
  destinationCountry,
  emailText,
  optionalText,
  requiredText,
  uploadedFile,
  verificationCode,
} from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

const documentFile = uploadedFile(
  ["application/pdf", "image/jpeg", "image/png"],
  "Choose a PDF, JPG or PNG file.",
);

/** First step. The country decides the dial code and the names of the numbers in the second step. */
export const createContactSchema = (markets: Market[]) =>
  z.object({
    company: requiredText("Enter your company name."),
    email: emailText,
    country: destinationCountry(markets, "Choose the country of your company."),
    phone: z
      .string()
      .trim()
      .regex(/^(?:[ ()-]*\d){5,15}$/, "Enter your phone number without the country code."),
    news: z.boolean(),
  });

/** The first step also sets the password of the account the application creates. */
export const createAccountSchema = (markets: Market[]) =>
  createContactSchema(markets)
    .extend({ password: newPassword, confirmPassword })
    .superRefine(checkPasswordsMatch);

/** Second step without its files. */
export const companySchema = z.object({
  role: z.enum(["buy", "sell", "both"], "Choose what your company will do."),
  registrationNumber: requiredText("Enter the number on your registration document."),
  taxId: optionalText,
  address: requiredText("Enter the registered address."),
  fullName: requiredText("Enter your name."),
  jobTitle: requiredText("Enter your job title."),
  authorized: z.boolean().refine((authorized) => authorized, "Confirm that you may act for the company."),
  terms: z.boolean().refine((accepted) => accepted, "Accept the terms to create an account."),
});

export const verificationSchema = companySchema.extend({
  registrationProof: documentFile,
  addressProof: documentFile,
});

/** Third step: the code from the email proves it, then the application is sent. */
export const applicationCodeSchema = z.object({ code: verificationCode });

export type ContactDetails = z.infer<ReturnType<typeof createAccountSchema>>;
export type VerificationDetails = z.infer<typeof verificationSchema>;
export type BusinessApplication = ContactDetails & z.infer<typeof companySchema>;
export type ApplicationCode = z.infer<typeof applicationCodeSchema>;
