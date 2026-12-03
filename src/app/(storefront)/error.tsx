// coding-standard: maintained
"use client";

import { ErrorMessage } from "@/components/common";

export default function MarketplaceError({ retry }: { retry: () => void }) {
  return <ErrorMessage retry={retry} />;
}
