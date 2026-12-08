// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import { ConfirmDialog } from "@/components/common";
import { useRemoveFromAccount } from "@/hooks/queries/use-account";
import type { Removal } from "@/schemas/account.schema";

type RemoveButtonProps = Removal & {
  triggerLabel: ReactNode;
  title: string;
  description: string;
  confirmLabel: string;
};

/** Removes an address, a payment method, a signed-in device or the whole account after a question. */
export default function RemoveButton({ kind, id, ...dialog }: RemoveButtonProps) {
  const { mutateAsync } = useRemoveFromAccount();

  return <ConfirmDialog {...dialog} onConfirm={() => mutateAsync({ kind, id })} />;
}
