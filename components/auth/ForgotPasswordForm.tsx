// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { requestPasswordReset } from "@/lib/actions/auth";
import { forgotPasswordSchema } from "@/lib/schemas/auth";

export default function ForgotPasswordForm() {
  return (
    <Form
      schema={forgotPasswordSchema}
      defaultValues={{ email: "" }}
      action={requestPasswordReset}
      submitLabel="Send reset link"
      sections={[
        {
          fields: [
            { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
          ],
        },
      ]}
    />
  );
}
