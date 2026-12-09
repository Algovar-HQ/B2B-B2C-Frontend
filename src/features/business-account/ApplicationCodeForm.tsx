// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form } from "@/components/common";
import { useResendRegistrationCode } from "@/hooks/queries/use-auth";
import { useApplyForBusinessAccount } from "@/hooks/queries/use-business-account";
import {
  applicationCodeSchema,
  type ContactDetails,
  type VerificationDetails,
} from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";

type ApplicationCodeFormProps = {
  contact: ContactDetails;
  details: VerificationDetails;
  market?: Market;
};

/** Last step: the code from the email, which sends the application. */
export default function ApplicationCodeForm({ contact, details, market }: ApplicationCodeFormProps) {
  const router = useRouter();
  const resend = useResendRegistrationCode();

  return (
    <Form
      schema={applicationCodeSchema}
      defaultValues={{ code: "" }}
      mutation={useApplyForBusinessAccount(contact, details, market)}
      onSuccess={() => router.push("/account/settings")}
      submitLabel="Send application"
      wideSubmit
      sections={[
        {
          fields: [
            {
              name: "code",
              type: "code",
              label: "Verification code",
              sent: true,
              send: () => resend.mutateAsync({ email: contact.email }),
            },
          ],
        },
      ]}
    />
  );
}
