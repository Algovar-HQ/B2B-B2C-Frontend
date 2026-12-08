// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useResendRegistrationCode, useVerifyEmail } from "@/hooks/queries/use-auth";
import { useAfterSignIn } from "@/hooks/use-after-sign-in";
import { verifyEmailSchema } from "@/schemas/auth.schema";

/** Second step of registering: the code from the email creates the account. */
export default function VerifyEmailForm({ email }: { email: string }) {
  const resend = useResendRegistrationCode();

  return (
    <Form
      schema={verifyEmailSchema}
      defaultValues={{ email, code: "" }}
      mutation={useVerifyEmail()}
      onSuccess={useAfterSignIn()}
      submitLabel="Create account"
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
          ],
        },
      ]}
    />
  );
}
