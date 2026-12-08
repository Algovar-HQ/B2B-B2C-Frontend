// coding-standard: maintained
import "server-only";
import { api, type ApiVisitor } from "@/lib/api-client";
import type { ApiUser } from "@/lib/api/users";
import type { SessionTokens } from "@/lib/session";

/** Answer of every call that signs in. With `mfa_required` it has no tokens yet. */
export type AuthResponse = {
  user: ApiUser | null;
  tokens: SessionTokens | null;
  mfa_required?: boolean;
};

type CodeSent = { message: string; expires_in_seconds: number };
type Done = { success: true; message: string };

type RegisterBody = {
  email: string;
  password: string;
  full_name: string;
  locale: "en";
  account_type: "customer" | "b2b_buyer" | "seller";
  marketing_opt_in: boolean;
  terms_accepted: boolean;
};

type CodeChannel = "email" | "phone";

/** A device where the account is signed in. */
type ApiSession = {
  id: string;
  ip_address: string | null;
  user_agent: string | null;
  last_used_at: string | null;
  is_current: boolean;
};

export const authApi = {
  register: (body: RegisterBody) => api.post<CodeSent & { email: string }>("/auth/register", body),

  verifyRegistration: (body: { email: string; code: string }) =>
    api.post<AuthResponse>("/auth/register/verify", body),

  resendRegistration: (body: { email: string }) => api.post<CodeSent>("/auth/register/resend", body),

  login: (body: { email: string; password: string }) => api.post<AuthResponse>("/auth/login", body),

  requestSignInCode: (body: { channel: CodeChannel; identifier: string }) =>
    api.post<CodeSent>("/auth/otp/request", { ...body, purpose: "login" }),

  signInWithCode: (body: { channel: CodeChannel; identifier: string; code: string }) =>
    api.post<AuthResponse>("/auth/otp/verify", { ...body, purpose: "login" }),

  requestContactCode: (contact: CodeChannel) =>
    api.post<CodeSent>(contact === "email" ? "/auth/verify-email/request" : "/auth/verify-phone/request"),

  confirmContact: (contact: CodeChannel, code: string) =>
    api.post<Done>(contact === "email" ? "/auth/verify-email/confirm" : "/auth/verify-phone/confirm", { code }),

  forgotPassword: (body: { email: string }) => api.post<CodeSent>("/auth/password/forgot", body),

  resetPassword: (body: { email: string; code: string; new_password: string }) =>
    api.post<Done>("/auth/password/reset", body),

  changePassword: (body: { current_password: string; new_password: string }) =>
    api.post<Done>("/auth/password/change", body),

  /** From the proxy, which has no current request for the client to read. */
  refresh: (refreshToken: string, visitor: ApiVisitor) =>
    api.post<AuthResponse>("/auth/refresh", { refresh_token: refreshToken }, { token: null, visitor }),

  logout: (body: { refresh_token?: string }) => api.post<Done>("/auth/logout", body),

  logoutAll: () => api.post<Done>("/auth/logout-all"),

  sessions: () => api.get<ApiSession[]>("/auth/sessions"),

  revokeSession: (id: string) => api.delete<Done>(`/auth/sessions/${encodeURIComponent(id)}`),
};
