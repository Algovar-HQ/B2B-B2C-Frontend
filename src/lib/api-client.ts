// coding-standard: maintained
import "server-only";
import { headers } from "next/headers";
import { apiBaseUrl } from "@/lib/server-config";
import { getAccessToken } from "@/lib/session";

const API_BASE = `${apiBaseUrl}/api/v1`;

/** The backend sleeps when idle, so its first answer can take most of a minute. */
const TIMEOUT_MS = 60_000;

const messages = {
  unreachable: "We could not reach the server. Try again in a minute.",
  tooMany: "Too many tries. Wait a minute, then try again.",
  server: "The server had a problem. Try again in a minute.",
  unknown: "Something went wrong. Try again.",
};

/** The error answer of every endpoint. */
type ApiErrorBody = {
  error?: {
    code?: string;
    message?: string;
    details?: { field?: string; message?: string }[];
  };
};

/** A failed call. `fieldErrors` holds the backend's messages by its (snake_case) field name. */
export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors: Record<string, string[]>;

  constructor(message: string, status: number, code: string, fieldErrors: Record<string, string[]> = {}) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }

  static fromResponse(status: number, body: ApiErrorBody | null) {
    const details = body?.error?.details ?? [];
    const fieldErrors: Record<string, string[]> = {};
    details.forEach(({ field, message }) => {
      if (field && message) fieldErrors[field] = [...(fieldErrors[field] ?? []), message];
    });
    // A 503 names the backend service that is down, such as the email codes; other 5xx text is internal.
    const internal = status >= 500 && status !== 503;
    const message =
      status === 429
        ? messages.tooMany
        : internal
          ? messages.server
          : (details[0]?.message ?? body?.error?.message ?? messages.unknown);
    return new ApiClientError(message, status, body?.error?.code ?? "UNKNOWN_ERROR", fieldErrors);
  }
}

/** Browser and address of the visitor, so the backend's sessions and rate limits see them, not this server. */
export type ApiVisitor = { userAgent?: string; forwardedFor?: string };

type RequestOptions = {
  /** The access token to send. Default: the signed-in visitor's; `null` sends none. */
  token?: string | null;
  /** Default: read from the request this server is answering. */
  visitor?: ApiVisitor;
};

async function currentVisitor(): Promise<ApiVisitor> {
  const incoming = await headers();
  return {
    userAgent: incoming.get("user-agent") ?? undefined,
    forwardedFor: incoming.get("x-forwarded-for") ?? undefined,
  };
}

/** Calls the backend from the server only. One function per endpoint lives in `lib/api/<domain>.ts`. */
class ApiClient {
  private async request<T>(
    endpoint: string,
    init: { method: string; body?: BodyInit; json?: boolean },
    options: RequestOptions = {},
  ): Promise<T> {
    const token = options.token === undefined ? await getAccessToken() : options.token;
    const { userAgent, forwardedFor } = options.visitor ?? (await currentVisitor());

    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: init.method,
      body: init.body,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        Accept: "application/json",
        ...(init.json ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(userAgent ? { "User-Agent": userAgent } : {}),
        ...(forwardedFor ? { "X-Forwarded-For": forwardedFor } : {}),
      },
    }).catch(() => {
      throw new ApiClientError(messages.unreachable, 0, "NETWORK_ERROR");
    });

    if (response.status === 204) return undefined as T;
    const data: unknown = await response.json().catch(() => null);
    if (!response.ok) throw ApiClientError.fromResponse(response.status, data as ApiErrorBody | null);
    return data as T;
  }

  get<T>(endpoint: string, options?: RequestOptions) {
    return this.request<T>(endpoint, { method: "GET" }, options);
  }

  post<T>(endpoint: string, body?: unknown, options?: RequestOptions) {
    return this.request<T>(endpoint, { method: "POST", body: JSON.stringify(body ?? {}), json: true }, options);
  }

  patch<T>(endpoint: string, body: unknown, options?: RequestOptions) {
    return this.request<T>(endpoint, { method: "PATCH", body: JSON.stringify(body), json: true }, options);
  }

  delete<T>(endpoint: string, options?: RequestOptions) {
    return this.request<T>(endpoint, { method: "DELETE" }, options);
  }

  /** Multipart, for files. `fetch` sets its `Content-Type` with the boundary. */
  upload<T>(endpoint: string, formData: FormData, options?: RequestOptions) {
    return this.request<T>(endpoint, { method: "POST", body: formData }, options);
  }
}

export const api = new ApiClient();
