// coding-standard: maintained
import { z } from "zod";
import type { Market } from "@/types/market";

const optional = z.string().trim().max(500, "Use 500 characters or fewer.");
const required = (message: string) =>
  z.string().trim().min(1, message).max(200, "Use 200 characters or fewer.");

/** The same rules run in the form and again in the Server Action. */
export function createCheckoutSchema(markets: Market[]) {
  return z
    .object({
      email: z
        .string()
        .trim()
        .pipe(z.email("Enter an email address, for example name@example.com.")),
      phone: z
        .string()
        .trim()
        .regex(
          /^\+[1-9][\d -]{6,18}$/,
          "Start with + and the country code, for example +1 555 010 0000.",
        ),
      fullName: required("Enter the name of the person receiving the order."),
      country: required("Choose the destination country."),
      line1: required("Enter the street address."),
      line2: optional,
      city: required("Enter the city."),
      region: optional,
      postalCode: optional,
      notes: optional,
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
