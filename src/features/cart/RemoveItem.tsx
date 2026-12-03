// coding-standard: maintained
"use client";

import { useEffect, useRef } from "react";
import { ConfirmDialog } from "@/components/common";
import { useRemoveFromCart } from "@/hooks/use-cart";

type RemoveItemProps = { lineKey: string; title: string };

export default function RemoveItem({ lineKey, title }: RemoveItemProps) {
  const { mutateAsync } = useRemoveFromCart();
  const container = useRef<HTMLDivElement>(null);
  const removed = useRef(false);

  // The button disappears with its line, so the focus moves to the title of the cart.
  useEffect(() => {
    const cartTitle = container.current?.closest("[data-cart]")?.querySelector("h1");
    return () => {
      if (removed.current) setTimeout(() => cartTitle?.focus());
    };
  }, []);

  return (
    <div ref={container}>
      <ConfirmDialog
        triggerLabel={
          <>
            Remove <span className="sr-only">{title}</span>
          </>
        }
        title="Remove this item?"
        description={`${title} will be removed from your cart.`}
        confirmLabel="Remove"
        onConfirm={async () => {
          await mutateAsync(lineKey);
          removed.current = true;
        }}
      />
    </div>
  );
}
