// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useBusinessContact } from "@/hooks/queries/use-business-account";
import { marketOptions } from "@/lib/marketOptions";
import { createAccountSchema, type ContactDetails } from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";
import PhoneInput from "./PhoneInput";

type ContactFormProps = { markets: Market[]; onContinue: (contact: ContactDetails) => void };

export default function ContactForm({ markets, onContinue }: ContactFormProps) {
  return (
    <Form
      schema={createAccountSchema(markets)}
      defaultValues={{
        company: "",
        email: "",
        country: "",
        phone: "",
        password: "",
        confirmPassword: "",
        news: false,
      }}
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
            {
              name: "password",
              type: "password",
              label: "Password",
              description: "At least 8 characters, with a letter and a number",
              inputProps: { autoComplete: "new-password" },
            },
            {
              name: "confirmPassword",
              type: "password",
              label: "Confirm password",
              inputProps: { autoComplete: "new-password" },
            },
            { name: "news", type: "checkbox", label: "Send me news, tips and offers by email" },
          ],
        },
      ]}
    />
  );
}
