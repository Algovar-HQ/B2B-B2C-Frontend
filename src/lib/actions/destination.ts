// coding-standard: maintained
"use server";

import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookieOptions";
import { DESTINATION_COOKIE, getDestinationCountries, POSTAL_CODE_COOKIE } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import { createDestinationSchema, type DestinationDetails } from "@/schemas/destination.schema";
import { validateForm } from "@/lib/validateForm";
import type { FormResult } from "@/types/form";

export async function saveDestination(
  input: DestinationDetails,
): Promise<FormResult<DestinationDetails>> {
  const [markets, { suggested, others }] = await Promise.all([getMarkets(), getDestinationCountries()]);
  const countries = [...suggested, ...others].map((option) => option.value);
  const { fieldErrors } = validateForm(createDestinationSchema(countries, markets), input);
  if (fieldErrors) return { fieldErrors };

  const cookieStore = await cookies();
  cookieStore.set(DESTINATION_COOKIE, input.country, cookieOptions(365));
  const postalCode = input.postalCode.trim();
  if (postalCode) cookieStore.set(POSTAL_CODE_COOKIE, postalCode, cookieOptions(365));
  else cookieStore.delete(POSTAL_CODE_COOKIE);
  return {};
}
