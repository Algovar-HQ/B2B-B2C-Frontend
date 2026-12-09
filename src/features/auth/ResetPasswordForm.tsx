// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form } from "@/components/common";
import { useRequestPasswordReset, useResetPassword } from "@/hooks/queries/use-auth";
import { resetPasswordSchema } from "@/schemas/auth.schema";

/** The code from the email and a new password. Every device is signed out after it. */
export default function ResetPasswordForm({ email }: { email: string }) {
  const router = useRouter();
  const resend = useRequestPasswordReset();

  return (
    <Form
      schema={resetPasswordSchema}
      defaultValues={{ email, code: "", password: "", confirmPassword: "" }}
      mutation={useResetPassword()}
      onSuccess={() => router.push("/sign-in")}
      submitLabel="Change password"
      wideSubmit
      sections={[
        {
          fields: [
            {
              name: "code",
              type: "code",
              label: "Verification code",
              sent: true,
              send: () => resend.mutateAsync({ email }),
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
