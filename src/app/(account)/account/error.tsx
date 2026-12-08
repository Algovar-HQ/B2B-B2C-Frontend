// coding-standard: maintained
"use client";

import { ErrorMessage } from "@/components/common";

export default function AccountError({ retry }: { retry: () => void }) {
  return <ErrorMessage retry={retry} />;
}
