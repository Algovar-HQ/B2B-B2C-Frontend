// coding-standard: maintained
"use server";

import { z } from "zod";
import { getMarkets } from "@/lib/data/markets";
import { getUnits } from "@/lib/data/units";
import { createRfqSchema, type RfqDetails } from "@/lib/schemas/rfq";
import type { FormResult } from "@/types/form";

/** Checks the request. It stores and sends nothing: that needs the API. */
export async function checkRfqDetails(input: RfqDetails): Promise<FormResult<RfqDetails>> {
  const [markets, units] = await Promise.all([getMarkets(), getUnits()]);
  const parsed = createRfqSchema(markets, units).safeParse(input);
  return parsed.success ? {} : { fieldErrors: z.flattenError(parsed.error).fieldErrors };
}
