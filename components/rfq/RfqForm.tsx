// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { checkRfqDetails } from "@/lib/actions/rfq";
import { marketOptions } from "@/lib/marketOptions";
import { createRfqSchema, type RfqDetails } from "@/lib/schemas/rfq";
import type { Market } from "@/types/market";

type RfqFormProps = {
  markets: Market[];
  units: string[];
  currency: string;
  /** Chosen in the header. The buyer can still change it here. */
  country?: string;
  /** Values taken from the product page the buyer came from. */
  initial?: Pick<RfqDetails, "product" | "quantity" | "unit">;
};

export default function RfqForm({
  markets,
  units,
  currency,
  country = "",
  initial,
}: RfqFormProps) {
  return (
    <Form
      schema={createRfqSchema(markets, units)}
      defaultValues={{
        product: "",
        quantity: "",
        unit: units[0],
        targetPrice: "",
        details: "",
        country,
        neededBy: "",
        company: "",
        email: "",
        ...initial,
      }}
      action={checkRfqDetails}
      submitLabel="Check request"
      successTitle="Your request is complete"
      successText="It was not sent. Sending requests to suppliers is not available yet."
      sections={[
        {
          title: "What you need",
          columns: 2,
          fields: [
            { name: "product", type: "text", label: "Product", fullWidth: true },
            {
              name: "quantity",
              type: "text",
              label: "Quantity",
              inputProps: { inputMode: "numeric" },
            },
            {
              name: "unit",
              type: "select",
              label: "Unit",
              options: units.map((unit) => ({ value: unit, label: unit })),
            },
            {
              name: "details",
              type: "textarea",
              label: "Requirements",
              description: "Material, size, color, packaging, logo or certificates",
              fullWidth: true,
            },
            {
              name: "targetPrice",
              type: "text",
              label: `Target price per unit in ${currency}`,
              inputProps: { inputMode: "decimal" },
            },
          ],
        },
        {
          title: "Delivery",
          columns: 2,
          fields: [
            {
              name: "country",
              type: "select",
              label: "Destination country",
              placeholder: "Choose a country",
              options: marketOptions(markets),
              inputProps: { autoComplete: "country" },
            },
            { name: "neededBy", type: "date", label: "Needed by" },
          ],
        },
        {
          title: "Your business",
          columns: 2,
          fields: [
            {
              name: "company",
              type: "text",
              label: "Company name",
              inputProps: { autoComplete: "organization" },
            },
            { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
          ],
        },
      ]}
    />
  );
}
