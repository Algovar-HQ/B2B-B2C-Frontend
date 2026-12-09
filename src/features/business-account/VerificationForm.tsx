// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useCreateBusiness, useRegisterBusinessAccount } from "@/hooks/queries/use-business-account";
import {
  verificationSchema,
  type ContactDetails,
  type VerificationDetails,
} from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";

type VerificationFormProps = {
  contact: ContactDetails;
  market?: Market;
  /** A signed-in business account: what it runs. The company or store is created at once. */
  signedInRole?: "buy" | "sell";
  /** A visitor: the account exists and the code went to its email. Signed in: the application was sent. */
  onSubmitted: (details: VerificationDetails) => void;
};

export default function VerificationForm({
  contact,
  market,
  signedInRole,
  onSubmitted,
}: VerificationFormProps) {
  const register = useRegisterBusinessAccount(contact, market);
  const create = useCreateBusiness(contact, market);

  return (
    <Form
      schema={verificationSchema}
      defaultValues={{
        role: signedInRole ?? "buy",
        registrationNumber: "",
        taxId: "",
        address: "",
        fullName: "",
        jobTitle: "",
        authorized: false,
        terms: false,
      }}
      mutation={signedInRole ? create : register}
      onSuccess={(answer, details) => onSubmitted(details)}
      submitLabel={signedInRole ? "Send application" : "Create account"}
      wideSubmit
      sections={[
        {
          title: "Your company",
          fields: [
            {
              name: "role",
              type: "radio",
              label: "What will your company do?",
              // The account already buys or sells.
              showWhen: () => !signedInRole,
              options: [
                { value: "buy", label: "Buy" },
                { value: "sell", label: "Sell" },
                { value: "both", label: "Buy and sell" },
              ],
            },
            {
              name: "registrationNumber",
              type: "text",
              label: market?.registrationLabel ?? "Registration number",
            },
            { name: "taxId", type: "text", label: market?.taxIdLabel ?? "Tax ID" },
            {
              name: "address",
              type: "textarea",
              label: "Registered address",
              description: "As on your registration document",
              inputProps: { autoComplete: "street-address" },
            },
          ],
        },
        {
          title: "Contact person",
          fields: [
            {
              name: "fullName",
              type: "text",
              label: "Full name",
              inputProps: { autoComplete: "name" },
            },
            {
              name: "jobTitle",
              type: "text",
              label: "Job title",
              inputProps: { autoComplete: "organization-title" },
            },
            {
              name: "authorized",
              type: "checkbox",
              label: `I work for ${contact.company} and may act for it`,
            },
          ],
        },
        {
          title: "Documents",
          fields: [
            {
              name: "registrationProof",
              type: "file",
              accept: ".pdf,.jpg,.jpeg,.png",
              label: "Proof of registration",
              description:
                "Business license, registration certificate or articles of incorporation. PDF, JPG or PNG, up to 5 MB",
            },
            {
              name: "addressProof",
              type: "file",
              accept: ".pdf,.jpg,.jpeg,.png",
              label: "Proof of address",
              description:
                "Utility bill of the last 3 months, phone bill, bank statement, lease or tax registration. PDF, JPG or PNG, up to 5 MB",
            },
          ],
        },
        {
          fields: [
            { name: "terms", type: "checkbox", label: "I accept the terms of use and the privacy policy" },
          ],
        },
      ]}
    />
  );
}
