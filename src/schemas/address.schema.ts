// coding-standard: maintained
import { z } from "zod";
import { optionalText, requiredText } from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

/** Fields of every address form. Add `checkAddress(markets)` to the schema that uses them. */
export const addressShape = {
  fullName: requiredText("Enter the name of the person receiving the order."),
  country: requiredText("Choose the destination country."),
  line1: requiredText("Enter the street address."),
  line2: optionalText,
  city: requiredText("Enter the city."),
  region: optionalText,
  postalCode: optionalText,
};

export type AddressDetails = z.infer<z.ZodObject<typeof addressShape>>;

/** The rules of the chosen country, for `superRefine`. */
export function checkAddress(markets: Market[]) {
  return (details: AddressDetails, context: z.RefinementCtx) => {
    const report = (field: keyof AddressDetails, message: string) =>
      context.addIssue({ code: "custom", path: [field], message });

    if (!details.country) return;
    const market = markets.find((item) => item.country === details.country);
    if (!market) {
      report("country", "We do not deliver to this country.");
      return;
    }
    const { region, postalCode } = market;
    if (region?.required && !details.region) {
      report("region", `Enter the ${region.label.toLowerCase()}.`);
    }
    if (!postalCode) return;
    if (!details.postalCode) {
      if (postalCode.required) report("postalCode", `Enter the ${postalCode.label}.`);
    } else {
      const message = postalCodeError(postalCode, details.postalCode);
      if (message) report("postalCode", message);
    }
  };
}

/** The message for a postal code that does not fit the rule of its country, if it does not. */
export function postalCodeError(rule: Market["postalCode"], postalCode: string) {
  if (!rule || !postalCode || new RegExp(`^(?:${rule.pattern})$`, "i").test(postalCode)) return undefined;
  return `Enter a valid ${rule.label}, for example ${rule.example}.`;
}
