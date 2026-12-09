// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useProfile } from "@/hooks/queries/use-account";
import { useSaveTaxDetails } from "@/hooks/use-account";
import { marketOptions } from "@/lib/marketOptions";
import { createTaxFormSchema, type TaxFormDetails } from "@/schemas/account.schema";
import type { Market } from "@/types/market";

/** The tax ID has another name in each country. It starts with the country of the profile. */
export default function TaxForm({ markets }: { markets: Market[] }) {
  const { data: profile } = useProfile();

  return (
    <Form
      schema={createTaxFormSchema(markets)}
      defaultValues={{ country: profile?.country ?? "", registeredName: "", taxId: "" }}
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
