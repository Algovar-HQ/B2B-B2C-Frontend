// coding-standard: maintained
"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui";
import { updateCartQuantity } from "@/lib/actions/cart";

type QuantityFormProps = {
  lineKey: string;
  title: string;
  quantity: number;
  minOrder: number;
  orderIncrement: number;
};

/** Saves on Enter or when the field loses focus. The server checks the order rules. */
export default function QuantityForm({
  lineKey,
  title,
  quantity,
  minOrder,
  orderIncrement,
}: QuantityFormProps) {
  const [state, formAction, pending] = useActionState(updateCartQuantity, undefined);

  return (
    // noValidate: a native error on blur would pull the focus back into the field.
    <form action={formAction} noValidate className="w-28">
      <Input type="hidden" name="key" value={lineKey} />
      <Input
        name="quantity"
        type="number"
        min={minOrder}
        step={orderIncrement}
        defaultValue={quantity}
        readOnly={pending}
        aria-label={`Quantity of ${title}`}
        onBlur={(event) => {
          if (event.target.value !== String(quantity)) event.target.form?.requestSubmit();
        }}
      />
      <p role="status" className="mt-1 text-xs text-accent-foreground">
        {state?.message}
      </p>
    </form>
  );
}
