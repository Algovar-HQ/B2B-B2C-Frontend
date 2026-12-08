// coding-standard: maintained
"use client";

import { Trash2 } from "lucide-react";
import { ConfirmDialog, Tooltip } from "@/components/common";
import { Button } from "@/components/ui";
import { useRemoveFromCart } from "@/hooks/queries/use-cart";

type RemoveFromCartProps = {
  /** The lines it removes: one variation, or every line of a product. */
  keys: string[];
  text?: { tooltip?: string; title?: string; description?: string; confirm?: string };
  keepLabel?: string;
};

/** Bin icon with its name on hover. It asks before removing, as the cart of the reference site does. */
export default function RemoveFromCart({ keys, text, keepLabel }: RemoveFromCartProps) {
  const { mutateAsync } = useRemoveFromCart();

  return (
    <ConfirmDialog
      pill
      trigger={
        <Tooltip content={text?.tooltip ?? ""}>
          <Button variant="ghost" size="icon-sm" aria-label={text?.tooltip} className="size-6 min-h-0 hover:bg-transparent">
            <Trash2 aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </Button>
        </Tooltip>
      }
      title={text?.title ?? ""}
      description={text?.description ?? ""}
      confirmLabel={text?.confirm ?? ""}
      cancelLabel={keepLabel}
      onConfirm={() => mutateAsync(keys)}
    />
  );
}
