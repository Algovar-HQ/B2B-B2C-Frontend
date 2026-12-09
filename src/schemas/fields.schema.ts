// coding-standard: maintained
import { z } from "zod";
import type { Market } from "@/types/market";

const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const uploadedFile = (mimeTypes: string[], typeMessage: string) =>
  z
    .file("Choose a file.")
    .max(MAX_FILE_BYTES, "Choose a file of 5 MB or less.")
    .mime(mimeTypes, typeMessage);

/** A text value in the URL. Missing or invalid becomes "", which means no limit. */
export const urlText = z.string().trim().catch("");

/** A URL param that can repeat: one value arrives as a string. Empty values are left out. */
export const urlList = z.preprocess(
  (value) => (typeof value === "string" ? [value] : value),
  z.array(z.string()).catch([]).transform((values) => values.filter(Boolean)),
);

/** Text rules shared by the form schemas. */
export const optionalText = z.string().trim().max(500, "Use 500 characters or fewer.");

export const requiredText = (message: string) =>
  z.string().trim().min(1, message).max(200, "Use 200 characters or fewer.");

/** A count typed into a text field. It stays a string until the server uses it. */
export const wholeNumberText = z
  .string()
  .trim()
  .regex(/^[1-9]\d{0,8}$/, "Enter a whole number, 1 or more.");

export const destinationCountry = (
  markets: Market[],
  message = "Choose the destination country.",
) =>
  z
    .string()
    .refine(
      (country) => markets.some((market) => market.country === country),
      message,
    );

const PHONE_PATTERN = /^\+[1-9](?:[ ()-]*\d){6,14}$/;
const PHONE_MESSAGE = "Start with + and the country code, for example +1 555 010 0000.";

/** International number that starts with the country code. */
export const phoneText = z
  .string()
  .trim()
  .regex(PHONE_PATTERN, PHONE_MESSAGE);

/** The same number in a field that may stay empty. */
export const optionalPhoneText = z
  .string()
  .trim()
  .refine((phone) => !phone || PHONE_PATTERN.test(phone), PHONE_MESSAGE);

export const emailText = z
  .string()
  .trim()
  .pipe(z.email("Enter an email address, for example name@example.com."));

/** The code we send by email or text message. */
export const verificationCode = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "Enter the 6-digit code.");
