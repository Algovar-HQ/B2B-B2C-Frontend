// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useBusinessContact } from "@/hooks/use-business-account";
import { marketOptions } from "@/lib/marketOptions";
import { createContactSchema, type ContactDetails } from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";
import PhoneInput from "./PhoneInput";

type ContactFormProps = { markets: Market[]; onContinue: (contact: ContactDetails) => void };

export default function ContactForm({ markets, onContinue }: ContactFormProps) {
  return (
    <Form
      schema={createContactSchema(markets)}
      defaultValues={{ company: "", email: "", country: "", phone: "", news: false }}
      mutation={useBusinessContact()}
      onSuccess={(answer, contact) => onContinue(contact)}
      submitLabel="Continue"
      wideSubmit
      sections={[
        {
          fields: [
            {
              name: "company",
              type: "text",
              label: "Company name",
              inputProps: { autoComplete: "organization" },
            },
            { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
            {
              name: "country",
              type: "select",
              label: "Country or region",
              placeholder: "Choose a country",
              options: marketOptions(markets),
              inputProps: { autoComplete: "country" },
            },
            {
              name: "phone",
              type: "custom",
              label: "Phone number",
              render: ({ value, onChange, ...control }) => (
                <PhoneInput
                  markets={markets}
                  value={String(value)}
                  onChange={(event) => onChange(event.target.value)}
                  {...control}
                />
              ),
            },
            { name: "news", type: "checkbox", label: "Send me news, tips and offers by email" },
          ],
        },
      ]}
    />
  );
}
