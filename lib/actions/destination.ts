// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookieOptions";
import { DESTINATION_COOKIE } from "@/lib/data/destination";
import { getMarkets } from "@/lib/data/markets";
import { createDestinationSchema, type DestinationDetails } from "@/lib/schemas/destination";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

export async function saveDestination(
  input: DestinationDetails,
): Promise<FormResult<DestinationDetails>> {
  const { fieldErrors } = validateForm(createDestinationSchema(await getMarkets()), input);
  if (fieldErrors) return { fieldErrors };

  (await cookies()).set(DESTINATION_COOKIE, input.country, cookieOptions(365));
  return {};
}
