// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useTurnOffTwoStep } from "@/hooks/queries/use-account";
import { twoStepOffSchema } from "@/schemas/account.schema";

export default function TwoStepOffForm() {
  return (
    <Form
      schema={twoStepOffSchema}
      defaultValues={{ code: "", currentPassword: "" }}
      mutation={useTurnOffTwoStep()}
      submitLabel="Turn off"
      sections={[
        {
          columns: 2,
          fields: [
            {
              name: "code",
              type: "text",
              label: "Code from the app",
              description: "Or one of your backup codes",
              inputProps: { autoComplete: "one-time-code" },
            },
            {
              name: "currentPassword",
              type: "password",
              label: "Password",
              inputProps: { autoComplete: "current-password" },
            },
          ],
        },
      ]}
    />
  );
}
