// coding-standard: maintained
"use server";

import { getMarkets } from "@/services/markets";
import { getUnits } from "@/services/units";
import { createRfqSchema, type RfqDetails } from "@/schemas/rfq.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

/** Checks the request. It stores and sends nothing: that needs the API. */
export async function checkRfqDetails(input: RfqDetails): Promise<FormResult<RfqDetails>> {
  const [markets, units] = await Promise.all([getMarkets(), getUnits()]);
  const { fieldErrors } = validateForm(createRfqSchema(markets, units), input);
  return fieldErrors ? { fieldErrors } : { message: "Your request is complete. It was not sent." };
}
