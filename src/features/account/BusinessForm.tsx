// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveBusinessDetails } from "@/hooks/queries/use-business-account";
import { createBusinessDetailsSchema } from "@/schemas/businessAccount.schema";
import type { Business } from "@/types/business";
import type { Market } from "@/types/market";

/** The details of the company or store that can change. The numbers have the names of its country. */
export default function BusinessForm({ business, market }: { business: Business; market?: Market }) {
  const store = business?.kind === "store";

  return (
    <Form
      schema={createBusinessDetailsSchema(business?.kind)}
      defaultValues={{
        legalName: business?.legalName ?? "",
        displayName: business?.displayName ?? "",
        registrationNumber: business?.registrationNumber ?? "",
        taxId: business?.taxId ?? "",
        vatNumber: business?.vatNumber ?? "",
        email: business?.email ?? "",
        phone: business?.phone ?? "",
        address: business?.address ?? "",
      }}
      mutation={useSaveBusinessDetails(business)}
      submitLabel="Save business details"
      sections={[
        {
          columns: 2,
          fields: [
            {
              name: "legalName",
              type: "text",
              label: "Registered company name",
              inputProps: { autoComplete: "organization" },
            },
            { name: "displayName", type: "text", label: store ? "Store name" : "Trading name" },
            {
              name: "registrationNumber",
              type: "text",
              label: market?.registrationLabel ?? "Registration number",
            },
            { name: "taxId", type: "text", label: market?.taxIdLabel ?? "Tax ID" },
            { name: "vatNumber", type: "text", label: "VAT number" },
            { name: "email", type: "email", label: "Company email" },
            {
              name: "phone",
              type: "tel",
              label: "Company phone",
              description: "Start with + and the country code",
            },
            {
              name: "address",
              type: "textarea",
              label: "Registered address",
              fullWidth: true,
              showWhen: () => store,
              inputProps: { autoComplete: "street-address" },
            },
          ],
        },
      ]}
    />
  );
}
