// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveTaxDetails } from "@/hooks/queries/use-account";
import { marketOptions } from "@/lib/marketOptions";
import { createTaxFormSchema, type TaxFormDetails } from "@/schemas/account.schema";
import type { Market } from "@/types/market";

type TaxFormProps = { markets: Market[]; country: string };

/** The tax ID has another name in each country. */
export default function TaxForm({ markets, country }: TaxFormProps) {
  return (
    <Form
      schema={createTaxFormSchema(markets)}
      defaultValues={{ country, registeredName: "", taxId: "" }}
      mutation={useSaveTaxDetails()}
      submitLabel="Save tax information"
      sections={[
        {
          fields: [
            {
              name: "country",
              type: "select",
              label: "Country",
              options: marketOptions(markets),
              onChange: (form) => form.resetField("taxId"),
            },
            { name: "registeredName", type: "text", label: "Registered name" },
            ...markets.map((market) => ({
              name: "taxId" as const,
              type: "text" as const,
              label: market.taxIdLabel,
              showWhen: (values: TaxFormDetails) => values.country === market.country,
            })),
            {
              name: "certificate",
              type: "file",
              accept: ".pdf,.jpg,.jpeg,.png",
              label: "Tax exemption certificate",
              description: "Only if you have one. PDF, JPG or PNG, up to 5 MB",
            },
          ],
        },
      ]}
    />
  );
}
