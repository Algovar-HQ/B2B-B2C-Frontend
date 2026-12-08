// coding-standard: maintained
"use client";

import { ConfirmDialog } from "@/components/common";
import { Button } from "@/components/ui";
import { useChangeOrder } from "@/hooks/queries/use-orders";

export function AcceptQuote({ id, supplierName }: { id: string; supplierName: string }) {
  const { mutate, isPending } = useChangeOrder();

  return (
    <Button
      disabled={isPending}
      aria-label={`Accept the quote of ${supplierName}`}
      onClick={() => mutate({ id, change: "acceptQuote" })}
    >
      Accept quote
    </Button>
  );
}

export function CloseRequest({ id }: { id: string }) {
  const { mutateAsync } = useChangeOrder();

  return (
    <ConfirmDialog
      triggerLabel="Close request"
      title="Close this request?"
      description="Suppliers can no longer send quotes for it."
      confirmLabel="Close request"
      onConfirm={() => mutateAsync({ id, change: "closeRequest" })}
    />
  );
}
