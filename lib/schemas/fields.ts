// coding-standard: maintained
import { z } from "zod";

/** Text rules shared by the form schemas. */
export const optionalText = z.string().trim().max(500, "Use 500 characters or fewer.");

export const requiredText = (message: string) =>
  z.string().trim().min(1, message).max(200, "Use 200 characters or fewer.");

export const emailText = z
  .string()
  .trim()
  .pipe(z.email("Enter an email address, for example name@example.com."));
