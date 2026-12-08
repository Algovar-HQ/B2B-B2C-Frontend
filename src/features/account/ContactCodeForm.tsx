// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useRequestContactCode, useVerifyContact } from "@/hooks/queries/use-account";
import { contactCodeSchema, type ContactKind } from "@/schemas/account.schema";

/** Proves the email address or the phone number of the account with a code sent to it. */
export default function ContactCodeForm({ contact }: ContactKind) {
  const sendCode = useRequestContactCode();

  return (
    <Form
      schema={contactCodeSchema}
      defaultValues={{ contact, code: "" }}
      mutation={useVerifyContact()}
      submitLabel={contact === "email" ? "Verify email" : "Verify phone number"}
      sections={[
        {
          fields: [
            {
              name: "code",
              type: "code",
              label: "Verification code",
              send: () => sendCode.mutateAsync({ contact }),
            },
          ],
        },
      ]}
    />
  );
}
