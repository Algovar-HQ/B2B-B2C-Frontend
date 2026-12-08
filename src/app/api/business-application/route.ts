// coding-standard: maintained
import { companiesApi } from "@/lib/api/companies";
import { sellersApi } from "@/lib/api/sellers";
import { apiFailure } from "@/lib/apiFailure";
import { getAccessToken } from "@/lib/session";
import { createContactSchema, verificationSchema } from "@/schemas/businessAccount.schema";
import { getMarkets } from "@/services/markets";
import type { FormResult } from "@/types/form";

/** Check boxes arrive as the text "true" or "false". */
const checkboxes = ["news", "authorized", "terms"];

const answer = (result: FormResult, status = 200) => Response.json(result, { status });

/**
 * Last step of a business application, after the code signed the applicant in: the company (buy, both) or
 * the store (sell) with its documents, as multipart. A Route Handler, because a Server Action takes 1 MB.
 */
export async function POST(request: Request) {
  if (!(await getAccessToken())) return answer({ error: "Your session ended. Sign in again." }, 401);

  const form = await request.formData();
  const values = Object.fromEntries(
    [...form.entries()].map(([key, value]) => [key, checkboxes.includes(key) ? value === "true" : value]),
  );
  const markets = await getMarkets();
  const parsed = createContactSchema(markets).extend(verificationSchema.shape).safeParse(values);
  if (!parsed.success) {
    return answer({ error: "Some details of the application are missing. Start again." }, 400);
  }

  const application = parsed.data;
  const market = markets.find(({ country }) => country === application.country);
  const selling = application.role === "sell";
  // The backend has no field for the registered address of a company, the contact person or the proof of
  // address. The store of a seller takes the address.
  const fields: Record<string, string | File | undefined> = {
    legal_name: application.company,
    trade_license_number: application.registrationNumber,
    tax_id: application.taxId || undefined,
    email: application.email,
    phone: `${market?.dialCode ?? ""} ${application.phone}`.trim(),
    country_code: application.country,
    default_currency_code: market?.currency,
    default_locale: "en",
    trade_license: application.registrationProof,
    store_name: selling ? application.company : undefined,
    address_line1: selling ? application.address : undefined,
  };
  const body = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined) body.append(key, value);
  });

  try {
    await (selling ? sellersApi : companiesApi).create(body);
    return answer({ message: "Application sent. We review it and email you the result." });
  } catch (error) {
    return answer(apiFailure(error), 400);
  }
}
