// coding-standard: maintained
"use client";

import { useState } from "react";
import { QuantityStepper } from "@/components/common";
import { Paragraph } from "@/components/ui";
import { useUpdateCartQuantity } from "@/hooks/queries/use-cart";
import { ActionError } from "@/lib/callAction";

type CartQuantityProps = {
  lineKey: string;
  title: string;
  quantity: number;
  minOrder: number;
  orderIncrement: number;
};

/** Saves a click on minus or plus at once, a typed number when the field loses the focus. The server checks the order rules. */
export default function CartQuantity({ lineKey, title, quantity, minOrder, orderIncrement }: CartQuantityProps) {
  const [value, setValue] = useState(String(quantity));
  const { mutate, error } = useUpdateCartQuantity();
  const save = (next: string) => {
    if (next !== String(quantity)) mutate({ key: lineKey, quantity: next });
  };

  return (
    <div className="relative">
      <QuantityStepper
        pill
        value={value}
        minOrder={minOrder}
        orderIncrement={orderIncrement}
        aria-label={`Quantity of ${title}`}
        onChange={(next) => {
          setValue(next);
          // A typed value waits for the field to lose the focus.
          if (document.activeElement?.tagName !== "INPUT") save(next);
        }}
        onBlur={(event) => save(event.target.value)}
        onKeyDown={(event) => event.key === "Enter" && save(event.currentTarget.value)}
      />
      <Paragraph size="xs" tone="accent" role="status" className="absolute top-full left-0 mt-1 w-max max-w-60">
        {error instanceof ActionError && error.fieldErrors.quantity}
      </Paragraph>
    </div>
  );
}
