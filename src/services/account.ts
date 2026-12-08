// coding-standard: maintained
import "server-only";
import account from "@/data/account.json";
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

// Sample account until the API exists. Nobody is signed in.

async function supplierSummary(slug: string) {
  const supplier = await getSupplier(slug);
  return { slug, name: supplier?.name ?? slug, responseTime: supplier?.responseTime ?? "" };
}

export async function getProfile(): Promise<Profile> {
  return account.profile;
}

/** Devices where the account is signed in, this one first. */
export async function getSessions(): Promise<Session[]> {
  return sanitize(account?.sessions, "array");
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
