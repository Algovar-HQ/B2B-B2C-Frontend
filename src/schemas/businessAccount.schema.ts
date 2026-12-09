// coding-standard: maintained
import { z } from "zod";
import { checkPasswordsMatch, confirmPassword, fullName, newPassword } from "@/schemas/auth.schema";
import {
  destinationCountry,
  emailText,
  optionalPhoneText,
  requiredText,
  uploadedFile,
  verificationCode,
} from "@/schemas/fields.schema";
import type { Business } from "@/types/business";
import type { Market } from "@/types/market";

/** The backend takes these with at least 2 characters. */
const atLeastTwo = "Use at least 2 characters.";
const upTo = (max: number) => `Use ${max} characters or fewer.`;

const namedText = (message: string, max: number) =>
  requiredText(message).min(2, atLeastTwo).max(max, upTo(max));

const optionalNamedText = (max: number) =>
  z.string().trim().max(max, upTo(max)).refine((text) => text.length !== 1, atLeastTwo);

const documentFile = uploadedFile(
  ["application/pdf", "image/jpeg", "image/png"],
  "Choose a PDF, JPG or PNG file.",
);

/** First step. The country decides the dial code and the names of the numbers in the second step. */
export const createContactSchema = (markets: Market[]) =>
  z.object({
    company: namedText("Enter your company name.", 120),
    email: emailText,
    country: destinationCountry(markets, "Choose the country of your company."),
    phone: z
      .string()
      .trim()
      .regex(/^(?:[ ()-]*\d){5,15}$/, "Enter your phone number without the country code."),
    news: z.boolean(),
  });

/**
 * The first step also sets the password of the account the application creates. A signed-in applicant
 * has an account already, so has no password to set.
 */
export const createAccountSchema = (markets: Market[], signedIn = false) =>
  createContactSchema(markets)
    .extend({
      password: signedIn ? z.string() : newPassword,
      confirmPassword: signedIn ? z.string() : confirmPassword,
    })
    .superRefine(checkPasswordsMatch);

/** Second step without its files. */
const companySchema = z.object({
  role: z.enum(["buy", "sell", "both"], "Choose what your company will do."),
  registrationNumber: namedText("Enter the number on your registration document.", 80),
  taxId: optionalNamedText(64),
  address: namedText("Enter the registered address.", 200),
  fullName,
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

/** Details of a company or store that the backend can change later. A store needs its name. */
export const createBusinessDetailsSchema = (kind: Business["kind"]) =>
  z.object({
    legalName: namedText("Enter the registered name of your company.", 160),
    displayName:
      kind === "store" ? namedText("Enter the name of your store.", 120) : optionalNamedText(160),
    registrationNumber: optionalNamedText(80),
    taxId: optionalNamedText(64),
    vatNumber: optionalNamedText(64),
    email: z
      .string()
      .trim()
      .refine(
        (email) => !email || emailText.safeParse(email).success,
        "Enter an email address, for example name@example.com.",
      ),
    phone: optionalPhoneText,
    address: optionalNamedText(200),
    currency: z.string().regex(/^[A-Z]{3}$/, "Choose a currency from the list."),
    timeZone: z.string().max(64, "Choose a time zone from the list."),
  });

export type ContactDetails = z.infer<ReturnType<typeof createAccountSchema>>;
export type VerificationDetails = z.infer<typeof verificationSchema>;
export type ApplicationCode = z.infer<typeof applicationCodeSchema>;
export type BusinessDetails = z.infer<ReturnType<typeof createBusinessDetailsSchema>>;
