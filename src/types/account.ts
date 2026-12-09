// coding-standard: maintained
import type { OrderAddress } from "@/types/order";

export type Profile = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  /** Country the phone number belongs to. */
  phoneCountry?: string;
  /** Such as "Europe/Berlin". */
  timeZone?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  /** Signing in asks for a code of an authenticator app too. */
  twoStep?: boolean;
  /** News, tips and offers by email. */
  marketingOptIn?: boolean;
  /** Such as "customer", "b2b_buyer" or "seller". */
  roles?: string[];
};

/** A device where the account is signed in. */
export type Session = {
  id: string;
  userAgent: string;
  ipAddress: string;
  lastUsedAt: string;
  current: boolean;
};

export type SavedAddress = OrderAddress & {
  id: string;
  defaultShipping: boolean;
  defaultBilling: boolean;
};

/** A reference from the payment provider. It never holds card data. */
export type PaymentMethod = { id: string; label: string; detail: string };

export type Coupon = {
  code: string;
  amount: number;
  minimumOrder: number;
  validUntil: string;
  status: "available" | "used" | "expired";
  /** Slug of the only supplier that takes it. Without it, the whole marketplace does. */
  supplier?: string;
};

export type Conversation = {
  supplier: { slug: string; name: string; responseTime: string; logo?: string };
  unread: boolean;
  messages: { from: "buyer" | "supplier"; date: string; text: string }[];
};

type Quote = {
  id: string;
  supplier: { slug: string; name: string; responseTime: string };
  unitPrice: number;
  minQuantity: number;
  leadTimeDays: number;
  validUntil: string;
  terms: string;
};

export type QuoteRequest = {
  id: string;
  product: string;
  quantity: number;
  unit: string;
  details: string;
  country: string;
  created: string;
  status: "open" | "quoted" | "accepted" | "closed";
  quotes: Quote[];
};
