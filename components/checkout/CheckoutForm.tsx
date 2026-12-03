// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { checkCheckoutDetails } from "@/lib/actions/checkout";
import { createCheckoutSchema } from "@/lib/schemas/checkout";
import type { Market } from "@/types/market";
import { addressFields } from "./addressFields";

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
      action={checkCheckoutDetails}
      submitLabel="Check details"
      successTitle="Your details are complete"
      successText="No order was placed. Shipping, tax and payment are not available yet."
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
        { title: "Delivery address", columns: 2, fields: addressFields(markets) },
        { fields: [{ name: "notes", type: "textarea", label: "Order notes" }] },
      ]}
    />
  );
}
