// coding-standard: maintained
import "server-only";
import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookieOptions";

// The tokens live in our own cookies: the browser never calls the backend, so its own cookie never reaches it.
export const ACCESS_COOKIE = "access_token";
export const REFRESH_COOKIE = "refresh_token";
/** The name of the signed-in person, for the header, which would otherwise call the API on every page. */
export const NAME_COOKIE = "account_name";

const SECONDS_PER_DAY = 60 * 60 * 24;
/** As long as the backend keeps a refresh token (`JWT_REFRESH_EXPIRES_IN`). */
const REFRESH_DAYS = 7;
/** The access cookie goes a little before the token does, so the proxy renews it in time. */
const EXPIRY_MARGIN_SECONDS = 30;

export type SessionTokens = { access_token: string; refresh_token: string; expires_in: number };

type SessionCookie = {
  name: string;
  value: string;
  options: ReturnType<typeof cookieOptions>;
};

/** The cookies of a new token pair, for a Server Action and for the proxy's response. */
export function sessionCookies(tokens: SessionTokens, name: string): SessionCookie[] {
  const accessDays = Math.max(tokens.expires_in - EXPIRY_MARGIN_SECONDS, 0) / SECONDS_PER_DAY;
  return [
    { name: ACCESS_COOKIE, value: tokens.access_token, options: cookieOptions(accessDays) },
    { name: REFRESH_COOKIE, value: tokens.refresh_token, options: cookieOptions(REFRESH_DAYS) },
    { name: NAME_COOKIE, value: name, options: cookieOptions(REFRESH_DAYS) },
  ];
}

export const sessionCookieNames = [ACCESS_COOKIE, REFRESH_COOKIE, NAME_COOKIE];

/** Signs the visitor in. Only in a Server Action or a Route Handler. */
export async function saveSession(tokens: SessionTokens, name: string) {
  const store = await cookies();
  sessionCookies(tokens, name).forEach((cookie) => store.set(cookie.name, cookie.value, cookie.options));
}

/** Signs the visitor out of this browser. Only in a Server Action or a Route Handler. */
export async function clearSession() {
  const store = await cookies();
  sessionCookieNames.forEach((name) => store.delete(name));
}

/** Keeps the header's name in step with the profile. Only in a Server Action. */
export async function saveSessionName(name: string) {
  (await cookies()).set(NAME_COOKIE, name, cookieOptions(REFRESH_DAYS));
}

export async function getAccessToken() {
  return (await cookies()).get(ACCESS_COOKIE)?.value;
}

export async function getRefreshToken() {
  return (await cookies()).get(REFRESH_COOKIE)?.value;
}

/** Name of the signed-in person, or undefined for a visitor. */
export async function getSignedInName() {
  const store = await cookies();
  return store.has(REFRESH_COOKIE) ? (store.get(NAME_COOKIE)?.value ?? "") : undefined;
}
