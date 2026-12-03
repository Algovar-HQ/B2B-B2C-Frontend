// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookieOptions";
import { DESTINATION_COOKIE } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import { createDestinationSchema, type DestinationDetails } from "@/schemas/destination.schema";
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
