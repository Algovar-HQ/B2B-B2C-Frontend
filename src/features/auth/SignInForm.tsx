// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSignIn } from "@/hooks/queries/use-auth";
import { useAfterSignIn } from "@/hooks/use-after-sign-in";
import { signInSchema } from "@/schemas/auth.schema";

export default function SignInForm() {
  return (
    <Form
      schema={signInSchema}
      defaultValues={{ email: "", password: "" }}
      mutation={useSignIn()}
      onSuccess={useAfterSignIn()}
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
