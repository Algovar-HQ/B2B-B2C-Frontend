// coding-standard: maintained
import { z } from "zod";
import { emailText, requiredText } from "@/lib/schemas/fields";
import type { Market } from "@/types/market";

/** The same rules run in the form and again in the Server Action. */
export function createRfqSchema(markets: Market[], units: string[]) {
  return z.object({
    product: requiredText("Enter the product you need."),
    quantity: z
      .string()
      .trim()
      .regex(/^[1-9]\d{0,8}$/, "Enter a whole number, 1 or more."),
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
    country: z
      .string()
      .refine(
        (country) => markets.some((market) => market.country === country),
        "Choose the destination country.",
      ),
    neededBy: z
      .literal("")
      .or(z.iso.date("Enter a valid date."))
      .refine(
        (date) => !date || date >= new Date().toISOString().slice(0, 10),
        "Choose today or a later date.",
      ),
    company: requiredText("Enter your company name."),
    email: emailText,
  });
}

export type RfqDetails = z.infer<ReturnType<typeof createRfqSchema>>;
