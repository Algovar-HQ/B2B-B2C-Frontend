// coding-standard: maintained
import { api } from "@/lib/api-client";

/** The store of a selling business account, as the backend answers. */
export type StoreRecord = {
  id?: string;
  legal_name?: string;
  store_name?: string;
  tax_id?: string | null;
  vat_number?: string | null;
  trade_license_number?: string | null;
  email?: string | null;
  phone?: string | null;
  address_line1?: string | null;
  country_code?: string;
  default_currency_code?: string;
  timezone?: string | null;
  /** "pending", "approved" or "rejected". */
  verification_status?: string;
  rejection_reason?: string | null;
};

type StoreDetails = {
  legal_name: string;
  store_name: string;
  tax_id: string | null;
  vat_number: string | null;
  trade_license_number: string | null;
  email: string | null;
  phone: string | null;
  address_line1: string | null;
  default_currency_code: string;
  timezone: string | null;
};

/** Backend names of the fields of the business details form. */
const formFields = {
  store_name: "displayName",
  trade_license_number: "registrationNumber",
  address_line1: "address",
  default_currency_code: "currency",
};

export const sellersApi = {
  /** Needs a verified email; the store goes to review by itself. */
  create: (
    data: Partial<StoreDetails> & {
      legal_name: string;
      store_name: string;
      /** Lowercase letters, digits and hyphens; unique. */
      store_slug: string;
      country_code: string;
      default_currency_code: string;
      b2b_min_order_currency_code: string;
      default_locale: "en";
      terms_accepted: boolean;
    },
  ) => api.post<StoreRecord>("/sellers", data),

  mine: () => api.get<StoreRecord>("/sellers/mine"),

  update: (id: string, data: StoreDetails) =>
    api.patch<StoreRecord>(`/sellers/${encodeURIComponent(id)}`, data, formFields),

  /** Sends a rejected store to review again. */
  submitForReview: (id: string) =>
    api.post<unknown>(`/sellers/${encodeURIComponent(id)}/verifications`),
};
