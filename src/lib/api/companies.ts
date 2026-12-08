// coding-standard: maintained
import "server-only";
import { api } from "@/lib/api-client";

export const companiesApi = {
  /** Multipart: the company's fields and its documents, such as `trade_license`. Needs the `b2b_buyer` role. */
  create: (body: FormData) => api.upload<{ id: string }>("/companies", body),
};
