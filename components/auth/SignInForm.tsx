// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { signIn } from "@/lib/actions/auth";
import { signInSchema } from "@/lib/schemas/auth";

export default function SignInForm() {
  return (
    <Form
      schema={signInSchema}
      defaultValues={{ email: "", password: "" }}
      action={signIn}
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
