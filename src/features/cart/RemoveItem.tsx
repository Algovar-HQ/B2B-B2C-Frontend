// coding-standard: maintained
"use client";

import { ConfirmDialog } from "@/components/common";
import { useRemoveFromCart } from "@/hooks/use-cart";

type RemoveItemProps = { lineKey: string; title: string };

export default function RemoveItem({ lineKey, title }: RemoveItemProps) {
  const { mutateAsync } = useRemoveFromCart();

  return (
    <ConfirmDialog
      triggerLabel={
        <>
          Remove <span className="sr-only">{title}</span>
        </>
      }
      title="Remove this item?"
      description={`${title} will be removed from your cart.`}
      confirmLabel="Remove"
      onConfirm={() => mutateAsync(lineKey)}
    />
  );
}
