// coding-standard: maintained
import { ActionError } from "@/lib/callAction";
import { apiBaseUrl } from "@/lib/config";
import { sanitize } from "@/lib/utils";
import type { FormResult } from "@/types/form";

const API_BASE = `${apiBaseUrl}/api/v1`;
const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

export type SessionTokens = { access_token: string; refresh_token: string };

/** The error answer of every backend endpoint. */
type ApiErrorBody = {
  error?: { code?: string; message?: string; details?: { field?: string; message?: string }[] };
};

/** The error answer, whatever came back. */
const refused = (data: unknown) => sanitize(data as ApiErrorBody);

/** Backend field names our forms call otherwise, such as `{ new_password: "password" }`. */
type FieldNames = Record<string, string>;

/** A request the backend refused, with its HTTP status. */
export class ApiError extends ActionError {
  readonly status: number;

  constructor(status: number, result: FormResult) {
    super(result);
    this.status = status;
  }
}

/** `full_name` of the backend is `fullName` in our forms, unless `fields` names it otherwise. */
const formField = (field: string, fields: FieldNames) =>
  fields[field] ?? field.replace(/_([a-z])/g, (match, letter: string) => letter.toUpperCase());

/** A refused request as a form answer: the wrong fields below them, anything else as a notification. */
function toFormResult(status: number, body: ApiErrorBody, fields: FieldNames): FormResult {
  if (status === 429) return { error: "Too many tries. Wait a minute, then try again." };
  const details = sanitize(body?.error?.details, "array").filter(
    (detail) => detail?.field && detail?.field !== "body",
  );
  if (!details.length) return { error: body?.error?.message || "This did not work. Try again." };
  return {
    fieldErrors: Object.fromEntries(
      details.map((detail) => [formField(detail?.field ?? "", fields), [detail?.message ?? ""]]),
    ),
  };
}

/** Sends JSON with the session of this browser, and reads the answer: an object or a list. */
async function send(method: string, path: string, body?: unknown) {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data: unknown = await response.json().catch(() => ({}));
  return { response, data };
}

let refreshing: Promise<boolean> | undefined;

/**
 * Trades the refresh token for a new pair. One at a time: the backend ends the session when a
 * refresh token is used twice. Without a new pair the session of this browser ends.
 */
function refreshSession() {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken) return Promise.resolve(false);
  refreshing ??= send("POST", "/auth/refresh", { refresh_token: refreshToken })
    .then(({ response, data }) => {
      const tokens = sanitize(sanitize(data as { tokens?: Partial<SessionTokens> })?.tokens);
      if (!response.ok || !tokens?.access_token || !tokens?.refresh_token) throw new Error();
      saveSession({ access_token: tokens.access_token, refresh_token: tokens.refresh_token });
      return true;
    })
    .catch(() => {
      endSession();
      return false;
    })
    .finally(() => {
      refreshing = undefined;
    });
  return refreshing;
}

/** An expired access token is renewed once, then the request is sent again. A refusal throws `ApiError`. */
async function request<T>(method: string, path: string, body?: unknown, fields: FieldNames = {}) {
  let { response, data } = await send(method, path, body);
  if (refused(data)?.error?.code === "TOKEN_EXPIRED" && (await refreshSession())) {
    ({ response, data } = await send(method, path, body));
  }
  if (!response.ok) {
    throw new ApiError(response.status, toFormResult(response.status, refused(data), fields));
  }
  return data as T;
}

/** The backend, called from the browser by the hooks in `src/hooks/queries/`. */
export const api = {
  get: <T>(path: string) => request<T>("GET", path),
  post: <T>(path: string, body?: unknown, fields?: FieldNames) =>
    request<T>("POST", path, body, fields),
  patch: <T>(path: string, body: unknown, fields?: FieldNames) =>
    request<T>("PATCH", path, body, fields),
  delete: <T>(path: string) => request<T>("DELETE", path),
};

/** Whether this browser holds a session. Read it in the browser only. */
export const hasSession = () => localStorage.getItem(ACCESS_TOKEN_KEY) !== null;

/** Keeps the session of a sign-in in this browser. */
export function saveSession({ access_token, refresh_token }: SessionTokens) {
  localStorage.setItem(ACCESS_TOKEN_KEY, access_token);
  localStorage.setItem(REFRESH_TOKEN_KEY, refresh_token);
}

export function endSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}
