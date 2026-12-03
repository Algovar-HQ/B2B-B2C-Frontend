// coding-standard: maintained
import { z } from "zod";
import {
  destinationCountry,
  emailText,
  optionalText,
  requiredText,
  uploadedFile,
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

/** Second step without its files. */
export const companySchema = z.object({
  role: z.enum(["buy", "sell", "both"], "Choose what your company will do."),
  registrationNumber: requiredText("Enter the number on your registration document."),
  taxId: optionalText,
  address: requiredText("Enter the registered address."),
  fullName: requiredText("Enter your name."),
  jobTitle: requiredText("Enter your job title."),
  authorized: z.boolean().refine((authorized) => authorized, "Confirm that you may act for the company."),
});

export const verificationSchema = companySchema.extend({
  registrationProof: documentFile,
  addressProof: documentFile,
});

export type ContactDetails = z.infer<ReturnType<typeof createContactSchema>>;
export type VerificationDetails = z.infer<typeof verificationSchema>;
export type BusinessApplication = ContactDetails & z.infer<typeof companySchema>;
