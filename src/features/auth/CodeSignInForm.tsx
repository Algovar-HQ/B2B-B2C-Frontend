// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useRequestSignInCode, useSignInWithCode } from "@/hooks/queries/use-auth";
import { useAfterSignIn } from "@/hooks/use-after-sign-in";
import { codeSignInSchema } from "@/schemas/auth.schema";

/** Sign in without a password: a code by email or text message. */
export default function CodeSignInForm() {
  const sendCode = useRequestSignInCode();

  return (
    <Form
      schema={codeSignInSchema}
      defaultValues={{ channel: "email", identifier: "", code: "" }}
      mutation={useSignInWithCode()}
      onSuccess={useAfterSignIn()}
      submitLabel="Sign in"
      wideSubmit
      sections={[
        {
          fields: [
            {
              name: "channel",
              type: "radio",
              label: "Send the code to",
              options: [
                { value: "email", label: "Email" },
                { value: "phone", label: "Phone" },
              ],
              onChange: (form) => form.resetField("identifier"),
            },
            {
              name: "identifier",
              type: "email",
              label: "Email",
              required: true,
              showWhen: ({ channel }) => channel === "email",
              inputProps: { autoComplete: "email" },
            },
            {
              name: "identifier",
              type: "tel",
              label: "Phone number",
              description: "Start with + and the country code",
              required: true,
              showWhen: ({ channel }) => channel === "phone",
              inputProps: { autoComplete: "tel" },
            },
            {
              name: "code",
              type: "code",
              label: "Verification code",
              sendTo: ["identifier"],
              send: ({ channel, identifier }) => sendCode.mutateAsync({ channel, identifier }),
            },
          ],
        },
      ]}
    />
  );
}
