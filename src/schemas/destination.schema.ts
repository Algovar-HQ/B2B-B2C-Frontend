// coding-standard: maintained
import { z } from "zod";
import { postalCodeError } from "@/schemas/address.schema";
import { optionalText } from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

/** `countries`: the codes the delivery panel lists. The postal code follows the rule of the market, if we deliver there. */
export const createDestinationSchema = (countries: string[], markets: Market[]) =>
  z
    .object({
      country: z.string().refine((country) => countries.includes(country), "Choose the destination country."),
      postalCode: optionalText,
    })
    .superRefine(({ country, postalCode }, context) => {
      const rule = markets.find((market) => market.country === country)?.postalCode;
      const message = postalCodeError(rule, postalCode);
      if (message) context.addIssue({ code: "custom", path: ["postalCode"], message });
    });

export type DestinationDetails = z.infer<ReturnType<typeof createDestinationSchema>>;
