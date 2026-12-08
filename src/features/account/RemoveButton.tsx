// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import { ConfirmDialog } from "@/components/common";
import { useRemoveFromAccount } from "@/hooks/use-account";
import type { Removal } from "@/schemas/account.schema";

type RemoveButtonProps = Removal & {
  triggerLabel?: ReactNode;
  /** Own element that opens the question, such as a row of the settings, instead of `triggerLabel`. */
  trigger?: ReactNode;
  title: string;
  description: string;
  confirmLabel: string;
};

/** Removes an address, a payment method or the whole account after a question. */
export default function RemoveButton({ kind, id, ...dialog }: RemoveButtonProps) {
  const { mutateAsync } = useRemoveFromAccount();

  return <ConfirmDialog {...dialog} onConfirm={() => mutateAsync({ kind, id })} />;
}
