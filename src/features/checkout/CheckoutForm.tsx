// coding-standard: maintained
"use client";

import { addressFields, Form } from "@/components/common";
import { useCheckCheckoutDetails } from "@/hooks/queries/use-checkout";
import { createCheckoutSchema, type CheckoutDetails } from "@/schemas/checkout.schema";
import type { Market } from "@/types/market";

type CheckoutFormProps = {
  markets: Market[];
  /** Chosen in the header. The buyer can still change it here. */
  country?: string;
};

export default function CheckoutForm({ markets, country = "" }: CheckoutFormProps) {
  return (
    <Form
      schema={createCheckoutSchema(markets)}
      defaultValues={{
        email: "",
        phone: "",
        fullName: "",
        country,
        line1: "",
        line2: "",
        city: "",
        region: "",
        postalCode: "",
        notes: "",
      }}
      mutation={useCheckCheckoutDetails()}
      submitLabel="Check details"
      sections={[
        {
          title: "Contact",
          columns: 2,
          fields: [
            { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
            {
              name: "phone",
              type: "tel",
              label: "Phone",
              description: "Include the country code",
              inputProps: { autoComplete: "tel" },
            },
          ],
        },
        { title: "Delivery address", columns: 2, fields: addressFields<CheckoutDetails>(markets) },
        { fields: [{ name: "notes", type: "textarea", label: "Order notes" }] },
      ]}
    />
  );
}
