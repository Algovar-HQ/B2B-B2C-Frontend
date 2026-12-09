// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { Button, Paragraph } from "@/components/ui";
import { useVerifyTwoStep } from "@/hooks/queries/use-auth";
import { twoStepSignInSchema } from "@/schemas/auth.schema";

type TwoStepFormProps = {
  /** From the first step, which the account passed. */
  mfaToken: string;
  onSuccess: () => void;
  /** Back to the first step, such as after the code expired. */
  onRestart: () => void;
};

/** Second step of a sign-in, for an account with two-step sign-in turned on. */
export default function TwoStepForm({ mfaToken, onSuccess, onRestart }: TwoStepFormProps) {
  return (
    <div className="flex flex-col gap-4">
      <Paragraph>Enter the code from your authenticator app.</Paragraph>
      <Form
        schema={twoStepSignInSchema}
        defaultValues={{ code: "" }}
        mutation={useVerifyTwoStep(mfaToken)}
        onSuccess={onSuccess}
        submitLabel="Sign in"
        sections={[
          {
            fields: [
              {
                name: "code",
                type: "text",
                label: "Code",
                description: "No phone at hand? Enter one of your backup codes.",
                inputProps: { autoComplete: "one-time-code" },
              },
            ],
          },
        ]}
      />
      <Button variant="link" className="self-start px-0" onClick={onRestart}>
        Start again
      </Button>
    </div>
  );
}
