// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useBusinessContact } from "@/hooks/queries/use-business-account";
import { marketOptions } from "@/lib/marketOptions";
import { createAccountSchema, type ContactDetails } from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";
import PhoneInput from "./PhoneInput";

type ContactFormProps = {
  markets: Market[];
  onContinue: (contact: ContactDetails) => void;
  /** A signed-in account applies with its email, if it has one, and sets no password. */
  signedInEmail?: string;
};

export default function ContactForm({ markets, onContinue, signedInEmail }: ContactFormProps) {
  const signedIn = signedInEmail !== undefined;

  return (
    <Form
      schema={createAccountSchema(markets, signedIn)}
      defaultValues={{
        company: "",
        email: signedInEmail ?? "",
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
            {
              name: "email",
              type: "email",
              label: "Email",
              inputProps: { autoComplete: "email", readOnly: Boolean(signedInEmail) },
            },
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
              showWhen: () => !signedIn,
              inputProps: { autoComplete: "new-password" },
            },
            {
              name: "confirmPassword",
              type: "password",
              label: "Confirm password",
              showWhen: () => !signedIn,
              inputProps: { autoComplete: "new-password" },
            },
            {
              name: "news",
              type: "checkbox",
              label: "Send me news, tips and offers by email",
              showWhen: () => !signedIn,
            },
          ],
        },
      ]}
    />
  );
}
