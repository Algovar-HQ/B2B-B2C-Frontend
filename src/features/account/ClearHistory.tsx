// coding-standard: maintained
"use client";

import { ConfirmDialog } from "@/components/common";
import { useClearHistory } from "@/hooks/queries/use-account";

export default function ClearHistory() {
  const { mutateAsync } = useClearHistory();

  return (
    <ConfirmDialog
      triggerLabel="Clear history"
      title="Clear your browsing history?"
      description="The products you viewed on this device are removed from the list."
      confirmLabel="Clear"
      onConfirm={() => mutateAsync(undefined)}
    />
  );
}
