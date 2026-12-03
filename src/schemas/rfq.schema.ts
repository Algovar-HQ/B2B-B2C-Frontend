// coding-standard: maintained
import { z } from "zod";
import {
  destinationCountry,
  emailText,
  requiredText,
  wholeNumberText,
} from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

/** The same rules run in the form and again in the Server Action. */
export function createRfqSchema(markets: Market[], units: string[]) {
  return z.object({
    product: requiredText("Enter the product you need."),
    quantity: wholeNumberText,
    unit: z.string().refine((unit) => units.includes(unit), "Choose a unit."),
    targetPrice: z
      .string()
      .trim()
      .regex(
        /^(?!0+(\.0+)?$)(\d{1,9}(\.\d{1,2})?)?$/,
        "Enter an amount such as 4.50, or leave it empty.",
      ),
    details: z
      .string()
      .trim()
      .min(20, "Describe what you need in at least 20 characters.")
      .max(2000, "Use 2000 characters or fewer."),
    country: destinationCountry(markets),
    neededBy: z
      .literal("")
      .or(z.iso.date("Enter a valid date."))
      .refine(
        // 12 hours behind UTC it can still be the day before.
        (date) => !date || date >= new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString().slice(0, 10),
        "Choose today or a later date.",
      ),
    company: requiredText("Enter your company name."),
    email: emailText,
  });
}

export type RfqDetails = z.infer<ReturnType<typeof createRfqSchema>>;
