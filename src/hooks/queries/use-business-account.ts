// coding-standard: maintained
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useProfile } from "@/hooks/queries/use-account";
import { startSession, useClearReads } from "@/hooks/queries/use-auth";
import { authApi } from "@/lib/api/auth";
import { companiesApi, type CompanyRecord } from "@/lib/api/companies";
import { sellersApi, type StoreRecord } from "@/lib/api/sellers";
import { ApiError, hasSession } from "@/lib/api-client";
import { ActionError } from "@/lib/callAction";
import { queryKeys } from "@/lib/queryKeys";
import { sanitize } from "@/lib/utils";
import type {
  ApplicationCode,
  BusinessDetails,
  ContactDetails,
  VerificationDetails,
} from "@/schemas/businessAccount.schema";
import type { Business } from "@/types/business";
import type { FormResult } from "@/types/form";
import type { Market } from "@/types/market";

const SENT = "Your application was sent for review.";

/** What a signed-in account may run: a company to buy, a store to sell, or nothing as a customer. */
function businessRole(roles?: string[]) {
  const list = sanitize(roles, "array");
  if (list.includes("seller")) return "sell" as const;
  if (list.includes("b2b_buyer")) return "buy" as const;
  return undefined;
}

/** The backend says "verified" for a company and "approved" for a store. */
function reviewStatus(status?: string): Business["status"] {
  if (status === "verified" || status === "approved") return "approved";
  return status === "rejected" ? "rejected" : "pending";
}

function fromCompany(record: CompanyRecord): Business {
  const company = sanitize(record);
  return {
    kind: "company",
    id: company?.id ?? "",
    legalName: company?.legal_name ?? "",
    displayName: company?.trading_name ?? "",
    registrationNumber: company?.trade_license_number ?? "",
    taxId: company?.tax_id ?? "",
    vatNumber: company?.vat_number ?? "",
    email: company?.email ?? "",
    phone: company?.phone ?? "",
    country: company?.country_code ?? "",
    currency: company?.default_currency_code ?? "",
    timeZone: company?.timezone ?? "",
    taxExemption: company?.is_tax_exempt
      ? {
          reference: company?.tax_exempt_reference ?? "",
          until: company?.tax_exempt_until ?? "",
        }
      : undefined,
    address: "",
    status: reviewStatus(company?.verification_status),
    rejectionReason: company?.rejection_reason ?? "",
  };
}

function fromStore(record: StoreRecord): Business {
  const store = sanitize(record);
  return {
    kind: "store",
    id: store?.id ?? "",
    legalName: store?.legal_name ?? "",
    displayName: store?.store_name ?? "",
    registrationNumber: store?.trade_license_number ?? "",
    taxId: store?.tax_id ?? "",
    vatNumber: store?.vat_number ?? "",
    email: store?.email ?? "",
    phone: store?.phone ?? "",
    country: store?.country_code ?? "",
    currency: store?.default_currency_code ?? "",
    timeZone: store?.timezone ?? "",
    address: store?.address_line1 ?? "",
    status: reviewStatus(store?.verification_status),
    rejectionReason: store?.rejection_reason ?? "",
  };
}

/** `null` while the account has no company or store yet. */
async function fetchBusiness(role: "buy" | "sell") {
  try {
    return role === "sell" ? fromStore(await sellersApi.mine()) : fromCompany(await companiesApi.mine());
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

/** The company or store of the signed-in account, and what the account may run (`role`). */
export function useBusiness() {
  const { data: profile } = useProfile();
  const role = businessRole(profile?.roles);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.business,
    queryFn: () => fetchBusiness(role ?? "buy"),
    enabled: Boolean(role),
  });
  return { role, business: data, isLoading, isError, refetch };
}

/** The dial code of the market and the digits of the number, such as "+8801712345678". */
const fullPhone = (market: Market | undefined, phone: string) =>
  `${market?.dialCode ?? ""}${phone.replace(/\D/g, "")}`;

/** "Acme Trading Ltd." becomes "acme-trading-ltd". Another try adds a few letters. */
function storeSlug(name: string, again = false) {
  const base =
    name
      .normalize("NFKD")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "store";
  const slug = base.length < 3 ? `${base}-store` : base;
  return again ? `${slug}-${Math.random().toString(36).slice(2, 6)}` : slug;
}

/** Field errors for fields of another step: their messages become one notification. */
function asNotification(error: unknown): never {
  if (error instanceof ActionError && !error.message) {
    const messages = Object.values(error.fieldErrors).flat().filter(Boolean);
    throw new ActionError({ error: messages.join(" ") });
  }
  throw error;
}

/** Creates the company, or the store, of the signed-in business account. Both wait for review. */
async function createBusiness(contact: ContactDetails, details: VerificationDetails, market?: Market) {
  const shared = {
    legal_name: contact.company,
    tax_id: details.taxId || undefined,
    trade_license_number: details.registrationNumber,
    email: contact.email,
    phone: fullPhone(market, contact.phone),
    country_code: contact.country,
    default_currency_code: market?.currency ?? "",
    default_locale: "en" as const,
  };
  if (details.role !== "sell") {
    await companiesApi.create(shared);
    return;
  }
  const store = {
    ...shared,
    store_name: contact.company,
    address_line1: details.address.replace(/\s*\n\s*/g, ", "),
    b2b_min_order_currency_code: shared.default_currency_code,
    terms_accepted: details.terms,
  };
  try {
    await sellersApi.create({ ...store, store_slug: storeSlug(contact.company) });
  } catch (error) {
    // Another store has this name already.
    if (!(error instanceof ApiError && error.status === 409)) throw error;
    await sellersApi.create({ ...store, store_slug: storeSlug(contact.company, true) });
  }
}

/** The first step sends nothing. Its answers go with the second one. */
export const useBusinessContact = () =>
  useMutation<FormResult, Error, ContactDetails>({ mutationFn: async () => ({}) });

/** Second step of a visitor: creates the account, which sends a code to the email. */
export const useRegisterBusinessAccount = (contact: ContactDetails, market?: Market) =>
  useMutation<FormResult, Error, VerificationDetails>({
    mutationFn: ({ role, fullName, terms }) =>
      authApi
        .register({
          email: contact.email,
          password: contact.password,
          full_name: fullName,
          phone: fullPhone(market, contact.phone),
          locale: "en",
          account_type: role === "sell" ? "seller" : "b2b_buyer",
          marketing_opt_in: contact.news,
          terms_accepted: terms,
        })
        .then(() => ({}), asNotification),
  });

/** Last step of a visitor: the code proves the email, then the company or store is created. */
export const useApplyForBusinessAccount = (
  contact: ContactDetails,
  details: VerificationDetails,
  market?: Market,
) => {
  const clearReads = useClearReads();
  return useMutation<FormResult, Error, ApplicationCode>({
    mutationFn: async ({ code }) => {
      // After a failure below the account is signed in already: only the business is tried again.
      if (!hasSession()) {
        startSession(await authApi.verifyRegistration({ email: contact.email, code }));
      }
      await createBusiness(contact, details, market).catch(asNotification);
      return { message: SENT };
    },
    onSuccess: clearReads,
  });
};

/** A signed-in business account without its company or store yet finishes the application. */
export const useCreateBusiness = (contact: ContactDetails, market?: Market) => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, VerificationDetails>({
    mutationFn: async (details) => {
      await createBusiness(contact, details, market).catch(asNotification);
      return { message: SENT };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.business }),
  });
};

/** An empty field clears the value. */
export const useSaveBusinessDetails = (business: Business) => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, BusinessDetails>({
    mutationFn: async (details) => {
      const shared = {
        legal_name: details.legalName,
        trade_license_number: details.registrationNumber || null,
        tax_id: details.taxId || null,
        vat_number: details.vatNumber || null,
        email: details.email || null,
        phone: details.phone || null,
        default_currency_code: details.currency,
        timezone: details.timeZone || null,
      };
      if (business.kind === "store") {
        await sellersApi.update(business.id, {
          ...shared,
          store_name: details.displayName,
          address_line1: details.address || null,
        });
      } else {
        await companiesApi.update(business.id, { ...shared, trading_name: details.displayName || null });
      }
      return { message: "Business details saved" };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.business }),
  });
};

/** A rejected store goes to review again, such as after its details were corrected. */
export const useSendStoreForReview = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, void>({
    mutationFn: async () => {
      await sellersApi.submitForReview(id);
      return { message: "Your store was sent for review again." };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.business }),
  });
};
