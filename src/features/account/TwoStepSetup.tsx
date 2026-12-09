// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import QrCode from "@/components/common/QrCode";
import { Button, Paragraph, Text } from "@/components/ui";
import { useSetUpTwoStep, type useTurnOnTwoStep } from "@/hooks/queries/use-account";
import { twoStepOnSchema } from "@/schemas/account.schema";

/** Links an authenticator app, then its first code turns two-step sign-in on. */
export default function TwoStepSetup({ turnOn }: { turnOn: ReturnType<typeof useTurnOnTwoStep> }) {
  const setUp = useSetUpTwoStep();

  if (!setUp.data) {
    return (
      <>
        <Paragraph tone="muted" className="mb-4">
          After your password or sign-in code, signing in also asks for a code from an authenticator
          app on your phone.
        </Paragraph>
        <Button variant="secondary" isLoading={setUp.isPending} onClick={() => setUp.mutate()}>
          Set up two-step sign-in
        </Button>
      </>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Paragraph>
        Scan this code with your authenticator app, or enter the key{" "}
        <Text strong className="font-mono break-all">
          {setUp.data.secret}
        </Text>
        . Then enter the code the app shows.
      </Paragraph>
      <QrCode value={setUp.data.uri} label="QR code for your authenticator app" className="size-40" />
      <Form
        schema={twoStepOnSchema}
        defaultValues={{ code: "" }}
        mutation={turnOn}
        submitLabel="Turn on"
        sections={[
          {
            fields: [
              {
                name: "code",
                type: "text",
                label: "Code from the app",
                inputProps: { inputMode: "numeric", autoComplete: "one-time-code" },
              },
            ],
          },
        ]}
      />
    </div>
  );
}
