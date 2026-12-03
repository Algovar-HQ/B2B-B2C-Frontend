// coding-standard: maintained
import { z } from "zod";
import { emailText, optionalText, requiredText } from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

/** The same rules run in the form and again in the Server Action. */
export function createCheckoutSchema(markets: Market[]) {
  return z
    .object({
      email: emailText,
      phone: z
        .string()
        .trim()
        .regex(
          /^\+[1-9](?:[ ()-]*\d){6,14}$/,
          "Start with + and the country code, for example +1 555 010 0000.",
        ),
      fullName: requiredText("Enter the name of the person receiving the order."),
      country: requiredText("Choose the destination country."),
      line1: requiredText("Enter the street address."),
      line2: optionalText,
      city: requiredText("Enter the city."),
      region: optionalText,
      postalCode: optionalText,
      notes: optionalText,
    })
    .superRefine((details, context) => {
      const report = (field: keyof typeof details, message: string) =>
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
      } else if (!new RegExp(`^(?:${postalCode.pattern})$`, "i").test(details.postalCode)) {
        report("postalCode", `Enter a valid ${postalCode.label}, for example ${postalCode.example}.`);
      }
    });
}

export type CheckoutDetails = z.infer<ReturnType<typeof createCheckoutSchema>>;
