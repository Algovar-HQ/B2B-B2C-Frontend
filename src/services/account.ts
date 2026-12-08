// coding-standard: maintained
import "server-only";
import account from "@/data/account.json";
import { authApi } from "@/lib/api/auth";
import { usersApi } from "@/lib/api/users";
import { getSupplier } from "@/services/suppliers";
import type {
  Conversation,
  Coupon,
  PaymentMethod,
  Profile,
  QuoteRequest,
  SavedAddress,
  Session,
} from "@/types/account";
import { sanitize } from "@/lib/utils";

// The profile and the devices come from the API. Everything else is a sample account until its API exists.

async function supplierSummary(slug: string) {
  const supplier = await getSupplier(slug);
  return { slug, name: supplier?.name ?? slug, responseTime: supplier?.responseTime ?? "" };
}

/** The signed-in person. Only on pages behind the proxy's sign-in check. */
export async function getProfile(): Promise<Profile> {
  const user = sanitize(await usersApi.me());
  return {
    fullName: user?.full_name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    country: user?.country_code ?? "",
    emailVerified: Boolean(user?.email_verified_at),
    phoneVerified: Boolean(user?.phone_verified_at),
    offers: Boolean(user?.marketing_opt_in),
  };
}

/** Devices where the account is signed in, this one first. */
export async function getSessions(): Promise<Session[]> {
  return sanitize(await authApi.sessions(), "array")
    .map((session) => ({
      id: session?.id ?? "",
      userAgent: session?.user_agent ?? "",
      ipAddress: session?.ip_address ?? "",
      lastUsedAt: session?.last_used_at ?? "",
      current: Boolean(session?.is_current),
    }))
    .sort((first, second) => Number(second.current) - Number(first.current));
}

export async function getAddresses(): Promise<SavedAddress[]> {
  return account.addresses;
}

export async function getPaymentMethods(): Promise<PaymentMethod[]> {
  return account.paymentMethods;
}

export async function getCoupons(): Promise<Coupon[]> {
  return account.coupons as Coupon[];
}

export async function getConversations(): Promise<Conversation[]> {
  return Promise.all(
    account.conversations.map(async (conversation) => ({
      ...(conversation as Omit<Conversation, "supplier">),
      supplier: await supplierSummary(conversation.supplier),
    })),
  );
}

export async function getQuoteRequests(): Promise<QuoteRequest[]> {
  return Promise.all(
    account.quoteRequests.map(async ({ quotes, ...request }) => ({
      ...(request as Omit<QuoteRequest, "quotes">),
      quotes: await Promise.all(
        quotes.map(async (quote) => ({ ...quote, supplier: await supplierSummary(quote.supplier) })),
      ),
    })),
  );
}

export async function getQuoteRequest(id: string) {
  return (await getQuoteRequests()).find((request) => request.id === id);
}
