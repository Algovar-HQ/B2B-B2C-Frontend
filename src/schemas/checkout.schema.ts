// coding-standard: maintained
import { z } from "zod";
import { addressShape, checkAddress } from "@/schemas/address.schema";
import { emailText, optionalText, phoneText } from "@/schemas/fields.schema";
import type { Market } from "@/types/market";

/** The same rules run in the form and again in the Server Action. */
export const createCheckoutSchema = (markets: Market[]) =>
  z
    .object({ email: emailText, phone: phoneText, ...addressShape, notes: optionalText })
    .superRefine(checkAddress(markets));

export type CheckoutDetails = z.infer<ReturnType<typeof createCheckoutSchema>>;
