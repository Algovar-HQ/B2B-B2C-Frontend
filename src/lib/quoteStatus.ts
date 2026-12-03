// coding-standard: maintained
import type { QuoteRequest } from "@/types/account";

export const quoteStatusLabels: Record<QuoteRequest["status"], string> = {
  open: "Waiting for quotes",
  quoted: "Quotes received",
  accepted: "Accepted",
  closed: "Closed",
};
