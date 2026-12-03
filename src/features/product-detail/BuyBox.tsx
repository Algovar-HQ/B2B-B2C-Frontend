// coding-standard: maintained
"use client";

import Link from "next/link";
import { useFormContext, useWatch } from "react-hook-form";
import { AmountRow } from "@/components/common";
import { ChatButton } from "@/components/supplier";
import { Button, Paragraph } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { formatQuantity } from "@/lib/formatQuantity";
import { resolvePrice } from "@/lib/resolvePrice";
import type { AddToCartDetails } from "@/schemas/cart.schema";
import type { ProductDetail } from "@/types/product";
import type { Supplier } from "@/types/supplier";

type BuyBoxProps = {
  product: ProductDetail;
  supplier?: Pick<Supplier, "name" | "responseTime">;
};

/** Subtotal of the chosen quantity and the buttons of `PurchaseForm`. Stays at the bottom of small screens and of the order panel. */
export default function BuyBox({ product, supplier }: BuyBoxProps) {
  const { slug, inStock, minOrder, tiers, currency, unit } = product;
  const { isSubmitting } = useFormContext<AddToCartDetails>().formState;
  const quantity = Number(useWatch<AddToCartDetails, "quantity">({ name: "quantity" }));
  const { unitPrice, totalCents } = resolvePrice(tiers, quantity);
  const valid = Number.isInteger(quantity) && quantity >= minOrder;

  return (
    <div className="sticky bottom-0 z-sticky -mx-6 flex flex-col gap-3 border-t border-border bg-surface px-6 py-3 lg:-mx-4 lg:-mb-4 lg:p-4">
      <div aria-live="polite">
        {valid ? (
          <>
            <AmountRow label="Subtotal" value={formatMoney(totalCents / 100, currency)} />
            <Paragraph size="xs" tone="muted" className="text-right">
              {formatQuantity(quantity, unit)} at {formatMoney(unitPrice, currency)}
            </Paragraph>
          </>
        ) : (
          <Paragraph tone="muted">
            Choose {minOrder} or more {unit}s to see the subtotal.
          </Paragraph>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        <Button type="submit" disabled={!inStock || isSubmitting} className="col-span-full px-2">
          {inStock ? "Add to cart" : "Out of stock"}
        </Button>
        <Button asChild variant="outline" className="px-2">
          <Link href={`/rfq?product=${slug}${valid ? `&quantity=${quantity}` : ""}`}>Request a quote</Link>
        </Button>
        {supplier && <ChatButton {...supplier} />}
      </div>
    </div>
  );
}
