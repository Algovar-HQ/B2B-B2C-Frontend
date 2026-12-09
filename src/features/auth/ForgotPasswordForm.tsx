// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form } from "@/components/common";
import { useRequestPasswordReset } from "@/hooks/queries/use-auth";
import { forgotPasswordSchema } from "@/schemas/auth.schema";

export default function ForgotPasswordForm() {
  const router = useRouter();

  return (
    <Form
      schema={forgotPasswordSchema}
      defaultValues={{ email: "" }}
      mutation={useRequestPasswordReset()}
      onSuccess={(answer, { email }) =>
        router.push(`/reset-password?${new URLSearchParams({ email })}`)
      }
      submitLabel="Send code"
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
