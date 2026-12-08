// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useChangeEmail } from "@/hooks/queries/use-account";
import { changeEmailSchema } from "@/schemas/account.schema";

export default function EmailForm() {
  return (
    <Form
      schema={changeEmailSchema}
      defaultValues={{ email: "", currentPassword: "" }}
      mutation={useChangeEmail()}
      submitLabel="Change email"
      sections={[
        {
          columns: 2,
          fields: [
            {
              name: "email",
              type: "email",
              label: "New email",
              description: "We send a link to it. The old email stays until you open the link.",
              inputProps: { autoComplete: "email" },
            },
            {
              name: "currentPassword",
              type: "password",
              label: "Current password",
              inputProps: { autoComplete: "current-password" },
            },
          ],
        },
      ]}
    />
  );
}
