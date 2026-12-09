// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form } from "@/components/common";
import { useResendRegistrationCode, useVerifyEmail } from "@/hooks/queries/use-auth";
import { verifyEmailSchema } from "@/schemas/auth.schema";

/** Second step of registering: the code from the email creates the account. */
export default function VerifyEmailForm({ email }: { email: string }) {
  const router = useRouter();
  const resend = useResendRegistrationCode();

  return (
    <Form
      schema={verifyEmailSchema}
      defaultValues={{ email, code: "" }}
      mutation={useVerifyEmail()}
      onSuccess={() => router.push("/account")}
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
