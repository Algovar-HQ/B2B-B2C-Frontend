// coding-standard: maintained
import { z } from "zod";
import type { Market } from "@/types/market";

/** A text value in the URL. Missing or invalid becomes "", which means no limit. */
export const urlText = z.string().trim().catch("");

/** Text rules shared by the form schemas. */
export const optionalText = z.string().trim().max(500, "Use 500 characters or fewer.");

export const requiredText = (message: string) =>
  z.string().trim().min(1, message).max(200, "Use 200 characters or fewer.");

/** A count typed into a text field. It stays a string until the server uses it. */
export const wholeNumberText = z
  .string()
  .trim()
  .regex(/^[1-9]\d{0,8}$/, "Enter a whole number, 1 or more.");

export const destinationCountry = (markets: Market[]) =>
  z
    .string()
    .refine(
      (country) => markets.some((market) => market.country === country),
      "Choose the destination country.",
    );

export const emailText = z
  .string()
  .trim()
  .pipe(z.email("Enter an email address, for example name@example.com."));
