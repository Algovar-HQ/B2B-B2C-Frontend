// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form } from "@/components/common";
import { useSignIn } from "@/hooks/queries/use-auth";
import { pathAfterSignIn } from "@/lib/pathAfterSignIn";
import { signInSchema } from "@/schemas/auth.schema";
import TwoStepForm from "./TwoStepForm";

/**
 * After signing in it opens `?next=` or the account; with `stay` the page stays, as under a dialog
 * that closes once the user is known.
 */
export default function SignInForm({ stay = false }: { stay?: boolean }) {
  const router = useRouter();
  const signIn = useSignIn();
  const finish = () => !stay && router.push(pathAfterSignIn());

  if (signIn.data?.mfaToken) {
    return <TwoStepForm mfaToken={signIn.data.mfaToken} onSuccess={finish} onRestart={signIn.reset} />;
  }

  return (
    <Form
      schema={signInSchema}
      defaultValues={{ email: "", password: "" }}
      mutation={signIn}
      onSuccess={(answer) => !answer.mfaToken && finish()}
      submitLabel="Sign in"
      sections={[
        {
          fields: [
            { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
            {
              name: "password",
              type: "password",
              label: "Password",
              inputProps: { autoComplete: "current-password" },
            },
          ],
        },
      ]}
    />
  );
}
