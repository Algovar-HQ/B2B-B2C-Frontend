// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSignIn } from "@/hooks/useAuth";
import { signInSchema } from "@/lib/schemas/auth";

export default function SignInForm() {
  return (
    <Form
      schema={signInSchema}
      defaultValues={{ email: "", password: "" }}
      mutation={useSignIn()}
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
