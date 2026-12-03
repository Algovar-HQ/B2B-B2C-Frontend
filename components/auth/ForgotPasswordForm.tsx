// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useRequestPasswordReset } from "@/hooks/useAuth";
import { forgotPasswordSchema } from "@/lib/schemas/auth";

export default function ForgotPasswordForm() {
  return (
    <Form
      schema={forgotPasswordSchema}
      defaultValues={{ email: "" }}
      mutation={useRequestPasswordReset()}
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
