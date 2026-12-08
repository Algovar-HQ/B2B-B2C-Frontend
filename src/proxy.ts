// coding-standard: maintained
import { NextResponse, type NextRequest } from "next/server";
import { ApiClientError, type ApiVisitor } from "@/lib/api-client";
import { authApi, type AuthResponse } from "@/lib/api/auth";
import { nextPath } from "@/lib/nextPath";
import {
  ACCESS_COOKIE,
  NAME_COOKIE,
  REFRESH_COOKIE,
  sessionCookieNames,
  sessionCookies,
} from "@/lib/session";

/** Pages for visitors only. A signed-in person goes on to the account, or to `?next=`. */
const visitorPaths = ["/sign-in", "/register", "/forgot-password", "/reset-password"];

const isUnder = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(`${path}/`);

// Parallel requests, such as prefetches, can come with the same expired access token. The backend ends the
// whole session when a refresh token is used twice, so they share one refresh and its answer for a while.
const SHARE_MS = 10_000;
const refreshes = new Map<string, { answer: Promise<AuthResponse | null | undefined>; until: number }>();

/** New tokens; `null` when the session is over; `undefined` when the backend could not answer. */
function refreshOnce(refreshToken: string, visitor: ApiVisitor) {
  const now = Date.now();
  refreshes.forEach((entry, token) => {
    if (entry.until < now) refreshes.delete(token);
  });

  const shared = refreshes.get(refreshToken);
  if (shared) return shared.answer;

  const answer = authApi.refresh(refreshToken, visitor).catch((error: unknown) => {
    const ended = error instanceof ApiClientError && [400, 401, 403].includes(error.status);
    return ended ? null : undefined;
  });
  refreshes.set(refreshToken, { answer, until: now + SHARE_MS });
  return answer;
}

function signInRedirect(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const url = new URL("/sign-in", request.url);
  url.searchParams.set("next", `${pathname}${search}`);
  const response = NextResponse.redirect(url);
  sessionCookieNames.forEach((name) => response.cookies.delete(name));
  return response;
}

/**
 * Keeps the session alive and the private pages private: renews the access token from the refresh token
 * before the page or the Server Action needs it, and sends visitors without a session to sign in.
 * The backend still checks the token of every call.
 */
export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const isApi = pathname.startsWith("/api/");

  if (visitorPaths.some((path) => isUnder(pathname, path))) {
    if (!refreshToken) return NextResponse.next();
    return NextResponse.redirect(new URL(nextPath(searchParams.get("next")) ?? "/account", request.url));
  }

  if (!refreshToken) return isApi ? NextResponse.next() : signInRedirect(request);
  if (request.cookies.has(ACCESS_COOKIE)) return NextResponse.next();

  const answer = await refreshOnce(refreshToken, {
    userAgent: request.headers.get("user-agent") ?? undefined,
    forwardedFor: request.headers.get("x-forwarded-for") ?? undefined,
  });
  // The backend is down or asleep: go on, and let the page show its error.
  if (answer === undefined) return NextResponse.next();
  if (!answer?.tokens) return isApi ? NextResponse.next() : signInRedirect(request);

  const accountName = answer.user?.full_name ?? request.cookies.get(NAME_COOKIE)?.value ?? "";
  const cookies = sessionCookies(answer.tokens, accountName);
  // The page renders in this same request, so it gets the new cookies too, not only the browser.
  cookies.forEach(({ name, value }) => request.cookies.set(name, value));
  const response = NextResponse.next({ request: { headers: request.headers } });
  cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
  return response;
}

export const config = {
  matcher: [
    "/account/:path*",
    "/sign-in/:path*",
    "/register/:path*",
    "/forgot-password",
    "/reset-password",
    "/api/business-application",
  ],
};
