// coding-standard: maintained
import { api } from "@/lib/api-client";

/** The company of a buying business account, as the backend answers. */
export type CompanyRecord = {
  id?: string;
  legal_name?: string;
  trading_name?: string | null;
  tax_id?: string | null;
  vat_number?: string | null;
  trade_license_number?: string | null;
  email?: string | null;
  phone?: string | null;
  country_code?: string;
  default_currency_code?: string;
  timezone?: string | null;
  is_tax_exempt?: boolean;
  tax_exempt_reference?: string | null;
  /** Such as "2027-12-31". */
  tax_exempt_until?: string | null;
  /** "pending", "verified" or "rejected". */
  verification_status?: string;
  rejection_reason?: string | null;
};

type CompanyDetails = {
  legal_name: string;
  trading_name: string | null;
  tax_id: string | null;
  vat_number: string | null;
  trade_license_number: string | null;
  email: string | null;
  phone: string | null;
  default_currency_code: string;
  timezone: string | null;
};

/** Backend names of the fields of the business details form. */
const formFields = {
  trading_name: "displayName",
  trade_license_number: "registrationNumber",
  default_currency_code: "currency",
};

export const companiesApi = {
  /** Needs a verified email; the company then waits for review. */
  create: (
    data: Partial<CompanyDetails> & {
      legal_name: string;
      country_code: string;
      default_currency_code: string;
      default_locale: "en";
    },
  ) => api.post<CompanyRecord>("/companies", data),

  mine: () => api.get<CompanyRecord>("/companies/me"),

  update: (id: string, data: CompanyDetails) =>
    api.patch<CompanyRecord>(`/companies/${encodeURIComponent(id)}`, data, formFields),
};
