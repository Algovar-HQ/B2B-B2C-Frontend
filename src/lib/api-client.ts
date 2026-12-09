// coding-standard: maintained
import { ActionError } from "@/lib/callAction";
import { apiBaseUrl } from "@/lib/config";
import { sanitize } from "@/lib/utils";
import type { FormResult } from "@/types/form";

const API_BASE = `${apiBaseUrl}/api/v1`;
const ACCESS_TOKEN_KEY = "access_token";

/** The error answer of every backend endpoint. */
type ApiErrorBody = {
  error?: { message?: string; details?: { field?: string; message?: string }[] };
};

/** Backend field names our forms call otherwise, such as `{ new_password: "password" }`. */
type FieldNames = Record<string, string>;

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

/** Sends JSON with the session of this browser. A refused request throws an `ActionError`. */
async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  fields: FieldNames = {},
): Promise<T> {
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
  const data = sanitize(await response.json().catch(() => ({})));
  if (!response.ok) throw new ActionError(toFormResult(response.status, data, fields));
  return data as T;
}

/** The backend, called from the browser by the hooks in `src/hooks/queries/`. */
export const api = {
  post: <T>(path: string, body?: unknown, fields?: FieldNames) =>
    request<T>("POST", path, body, fields),
};

/** Keeps the session of a sign-in in this browser. */
export const saveSession = (accessToken: string) => localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);

export const endSession = () => localStorage.removeItem(ACCESS_TOKEN_KEY);
