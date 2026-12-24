// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveBusinessDetails } from "@/hooks/queries/use-business-account";
import { sanitize } from "@/lib/utils";
import { createBusinessDetailsSchema } from "@/schemas/businessAccount.schema";
import type { Business } from "@/types/business";
import type { Market } from "@/types/market";

type BusinessFormProps = {
  business: Business;
  /** Name the numbers after the country of the business, and offer their currencies. */
  markets?: Market[];
  timeZones?: { value: string; label: string }[];
};

const currencyNames = new Intl.DisplayNames(["en"], { type: "currency" });

/** The details of the company or store that can change. The numbers have the names of its country. */
export default function BusinessForm({ business, markets, timeZones }: BusinessFormProps) {
  const store = business?.kind === "store";
  const market = sanitize(markets, "array").find((option) => option?.country === business?.country);
  const currencies = [
    ...new Set([business?.currency, ...sanitize(markets, "array").map((option) => option?.currency)]),
  ]
    .filter((code): code is string => Boolean(code))
    .map((code) => ({ value: code, label: `${currencyNames.of(code)} (${code})` }));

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
        currency: business?.currency ?? "",
        timeZone: business?.timeZone ?? "",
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
              description: "Choose your country code and enter your phone number",
            },
            {
              name: "address",
              type: "textarea",
              label: "Registered address",
              fullWidth: true,
              showWhen: () => store,
              inputProps: { autoComplete: "street-address" },
            },
            { name: "currency", type: "select", label: "Currency", options: currencies },
            {
              name: "timeZone",
              type: "select",
              label: "Time zone",
              placeholder: "Not set",
              options: sanitize(timeZones, "array"),
            },
          ],
        },
      ]}
    />
  );
}
