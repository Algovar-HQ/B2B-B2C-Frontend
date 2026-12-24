// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form } from "@/components/common";
import { useRequestSignInCode, useSignInWithCode } from "@/hooks/queries/use-auth";
import { pathAfterSignIn } from "@/lib/pathAfterSignIn";
import { codeSignInSchema } from "@/schemas/auth.schema";
import TwoStepForm from "./TwoStepForm";

/** Sign in without a password: a code by email or text message. */
export default function CodeSignInForm() {
  const router = useRouter();
  const sendCode = useRequestSignInCode();
  const signIn = useSignInWithCode();
  const finish = () => router.push(pathAfterSignIn());

  if (signIn.data?.mfaToken) {
    return <TwoStepForm mfaToken={signIn.data.mfaToken} onSuccess={finish} onRestart={signIn.reset} />;
  }

  return (
    <Form
      schema={codeSignInSchema}
      defaultValues={{ channel: "email", identifier: "", code: "" }}
      mutation={signIn}
      onSuccess={(answer) => !answer.mfaToken && finish()}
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
              description: "Choose your country code and enter your phone number",
              required: true,
              showWhen: ({ channel }) => channel === "phone",
              inputProps: { autoComplete: "tel-national" },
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
