// coding-standard: maintained
"use client";

import { Input, Paragraph } from "@/components/ui";
import { useUpdateCartQuantity } from "@/hooks/use-cart";
import { ActionError } from "@/lib/callAction";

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
  const { mutateAsync, isPending, error } = useUpdateCartQuantity();

  async function save(formData: FormData) {
    // A failure shows below the field or as a notification.
    await mutateAsync({ key: lineKey, quantity: String(formData.get("quantity")) }).catch(() => {});
  }

  return (
    // noValidate: a native error on blur would pull the focus back into the field.
    <form action={save} noValidate className="w-28">
      <Input
        name="quantity"
        type="number"
        min={minOrder}
        step={orderIncrement}
        defaultValue={quantity}
        readOnly={isPending}
        aria-label={`Quantity of ${title}`}
        onBlur={(event) => {
          if (event.target.value !== String(quantity)) event.target.form?.requestSubmit();
        }}
      />
      <Paragraph size="xs" tone="accent" role="status" className="mt-1">
        {error instanceof ActionError && error.fieldErrors.quantity}
      </Paragraph>
    </form>
  );
}
