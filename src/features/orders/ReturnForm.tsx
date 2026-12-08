// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useRequestReturn } from "@/hooks/queries/use-orders";
import { createReturnFormSchema } from "@/schemas/order.schema";
import type { Order } from "@/types/order";

type ReturnFormProps = {
  orderId: string;
  lines: Pick<Order["lines"][number], "slug" | "title" | "quantity">[];
};

export default function ReturnForm({ orderId, lines }: ReturnFormProps) {
  return (
    <Form
      schema={createReturnFormSchema(lines)}
      defaultValues={{
        slug: lines[0].slug,
        quantity: String(lines[0].quantity),
        reason: "damaged",
        resolution: "refund",
        details: "",
      }}
      mutation={useRequestReturn(orderId)}
      submitLabel="Send request"
      sections={[
        {
          columns: 2,
          fields: [
            {
              name: "slug",
              type: "select",
              label: "Item",
              fullWidth: true,
              options: lines.map(({ slug, title }) => ({ value: slug, label: title })),
            },
            {
              name: "quantity",
              type: "text",
              label: "Quantity",
              inputProps: { inputMode: "numeric" },
            },
            {
              name: "reason",
              type: "select",
              label: "Reason",
              options: [
                { value: "damaged", label: "Arrived damaged" },
                { value: "defective", label: "Does not work" },
                { value: "wrong", label: "Wrong item" },
                { value: "missing", label: "Items are missing" },
                { value: "different", label: "Not as described" },
                { value: "changed", label: "I changed my mind" },
              ],
            },
            {
              name: "resolution",
              type: "radio",
              label: "What would you like?",
              fullWidth: true,
              options: [
                { value: "refund", label: "Refund" },
                { value: "replacement", label: "Replacement" },
              ],
            },
            { name: "details", type: "textarea", label: "What is wrong?", fullWidth: true },
            {
              name: "evidence",
              type: "file",
              accept: ".jpg,.jpeg,.png,.webp,.pdf",
              label: "Photo or document",
              description: "JPG, PNG, WebP or PDF, up to 5 MB",
              fullWidth: true,
            },
          ],
        },
      ]}
    />
  );
}
