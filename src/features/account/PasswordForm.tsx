// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useChangePassword } from "@/hooks/queries/use-account";
import { changePasswordSchema } from "@/schemas/account.schema";

export default function PasswordForm() {
  return (
    <Form
      schema={changePasswordSchema}
      defaultValues={{ currentPassword: "", password: "", confirmPassword: "" }}
      mutation={useChangePassword()}
      submitLabel="Change password"
      sections={[
        {
          columns: 2,
          fields: [
            {
              name: "currentPassword",
              type: "password",
              label: "Current password",
              fullWidth: true,
              inputProps: { autoComplete: "current-password" },
            },
            {
              name: "password",
              type: "password",
              label: "New password",
              description: "At least 8 characters, with a letter and a number",
              inputProps: { autoComplete: "new-password" },
            },
            {
              name: "confirmPassword",
              type: "password",
              label: "Confirm new password",
              inputProps: { autoComplete: "new-password" },
            },
          ],
        },
      ]}
    />
  );
}
