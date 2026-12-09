// coding-standard: maintained
import { api, type SessionTokens } from "@/lib/api-client";

/** Answer of every sign-in. Without tokens the account asks for a second step first, with `mfa_token`. */
export type AuthResponse = {
  tokens?: Partial<SessionTokens> | null;
  mfa_required?: boolean;
  mfa_token?: string;
};

/** A code went to the email address or phone number. */
type CodeSent = { message?: string; expires_in_seconds?: number };

type Done = { message?: string };

/** The secret for an authenticator app, as a key and as an `otpauth://` address for a QR code. */
type AuthenticatorSecret = { secret?: string; otpauth_uri?: string };

/** Single-use codes for when the app is not at hand. The backend shows them this once. */
type TwoStepTurnedOn = { backup_codes?: string[] };

/** A device where the account is signed in. */
export type SessionSummary = {
  id?: string;
  ip_address?: string | null;
  user_agent?: string | null;
  last_used_at?: string | null;
  is_current?: boolean;
};

type CodeRecipient = { channel: "email" | "phone"; purpose: "login"; identifier: string };

export const authApi = {
  /** Sends the code that creates the account. */
  register: (data: {
    email: string;
    password: string;
    full_name: string;
    phone?: string;
    locale: "en";
    /** A business account buys (`b2b_buyer`) or sells (`seller`). */
    account_type: "customer" | "b2b_buyer" | "seller";
    marketing_opt_in: boolean;
    terms_accepted: boolean;
    referral_code?: string;
  }) =>
    api.post<CodeSent>("/auth/register", data, {
      marketing_opt_in: "news",
      terms_accepted: "terms",
    }),

  verifyRegistration: (data: { email: string; code: string }) =>
    api.post<AuthResponse>("/auth/register/verify", data),

  resendRegistrationCode: (data: { email: string }) =>
    api.post<CodeSent>("/auth/register/resend", data),

  login: (data: { email: string; password: string }) => api.post<AuthResponse>("/auth/login", data),

  requestCode: (data: CodeRecipient) => api.post<CodeSent>("/auth/otp/request", data),

  verifyCode: (data: CodeRecipient & { code: string }) =>
    api.post<AuthResponse>("/auth/otp/verify", data),

  forgotPassword: (data: { email: string }) => api.post<CodeSent>("/auth/password/forgot", data),

  resetPassword: (data: { email: string; code: string; new_password: string }) =>
    api.post<Done>("/auth/password/reset", data, { new_password: "password" }),

  /** Second step of a sign-in: a code of the authenticator app, or a backup code. */
  verifyTwoStep: (data: { mfa_token: string; code: string }) =>
    api.post<AuthResponse>("/auth/mfa/verify", data),

  /** A new secret for the authenticator app. Two-step sign-in starts with `enableTwoStep`. */
  setUpTwoStep: () => api.post<AuthenticatorSecret>("/auth/mfa/setup"),

  enableTwoStep: (code: string) => api.post<TwoStepTurnedOn>("/auth/mfa/enable", { code }),

  disableTwoStep: (data: { code: string; password: string }) =>
    api.post<Done>("/auth/mfa/disable", data, { password: "currentPassword" }),

  logout: () => api.post<Done>("/auth/logout"),

  changePassword: (data: { current_password: string; new_password: string }) =>
    api.post<Done>("/auth/password/change", data, {
      current_password: "currentPassword",
      new_password: "password",
    }),

  /** Sends a code to the email address or the phone number of the account. */
  requestContactCode: (contact: "email" | "phone") =>
    api.post<CodeSent>(`/auth/verify-${contact}/request`),

  confirmContact: (contact: "email" | "phone", code: string) =>
    api.post<Done>(`/auth/verify-${contact}/confirm`, { code }),

  sessions: () => api.get<SessionSummary[]>("/auth/sessions"),

  revokeSession: (id: string) => api.delete<Done>(`/auth/sessions/${encodeURIComponent(id)}`),

  logoutAll: () => api.post<Done>("/auth/logout-all"),
};
