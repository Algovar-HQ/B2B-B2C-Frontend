// coding-standard: maintained
"use client";

import { Info, X } from "lucide-react";
import { useState } from "react";
import { Popover } from "@/components/common";
import { Button, Text } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { cn, sanitize } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";

type PriceByQuantityProps = {
  tiers?: ProductDetail["tiers"];
  currency?: string;
  quantity?: number;
  /** Price before the sale, struck through after each price. */
  originalUnitPrice?: number;
  title?: string;
};

/** Info icon after the unit price: the prices of every quantity range, the one of the line in dark. */
export default function PriceByQuantity({ tiers, currency, quantity = 0, originalUnitPrice, title = "" }: PriceByQuantityProps) {
  const [open, setOpen] = useState(false);
  const ranges = sanitize(tiers, "array");
  const current = ranges.findLast((tier) => quantity >= tier?.minQuantity) ?? ranges[0];
  if (!currency || ranges.length === 0) return null;

  return (
    <Popover
      title={title}
      hideTitle
      open={open}
      onOpenChange={setOpen}
      className="w-60 p-3"
      triggerClassName="min-h-0 align-middle text-subtle hover:no-underline"
      triggerLabel={
        <>
          <Info aria-hidden="true" className="size-3" />
          <span className="sr-only">{title}</span>
        </>
      }
    >
      <div className="flex items-center gap-1.5 text-xs leading-4 text-muted-foreground">
        <Info aria-hidden="true" className="size-4" />
        <Text className="flex-1">{title}</Text>
        <Button variant="ghost" size="icon-sm" aria-label="Close" onClick={() => setOpen(false)} className="size-5 min-h-0 text-subtle">
          <X aria-hidden="true" className="size-3.5" />
        </Button>
      </div>
      <dl className="text-xs leading-5">
        {ranges.map((tier, index) => {
          const next = ranges[index + 1]?.minQuantity;
          return (
            <div
              key={tier?.minQuantity}
              className={cn("flex gap-3 pt-1", tier === current ? "text-muted-foreground" : "text-subtle")}
            >
              <Text as="dt" className="flex-1">{next ? `${tier?.minQuantity}-${next - 1}` : `≥ ${tier?.minQuantity}`}</Text>
              <Text as="dd">{formatMoney(tier?.unitPrice, currency)}</Text>
              {originalUnitPrice && (
                <Text as="dd" tone="subtle" className="line-through">{formatMoney(originalUnitPrice, currency)}</Text>
              )}
            </div>
          );
        })}
      </dl>
    </Popover>
  );
}
