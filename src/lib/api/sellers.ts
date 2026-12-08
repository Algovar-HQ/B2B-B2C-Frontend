// coding-standard: maintained
import "server-only";
import { api } from "@/lib/api-client";

export const sellersApi = {
  /** Multipart: the store's fields and its documents, such as `trade_license`. Needs the `seller` role. */
  create: (body: FormData) => api.upload<{ id: string }>("/sellers", body),
};
