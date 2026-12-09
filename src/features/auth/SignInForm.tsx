// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form } from "@/components/common";
import { useSignIn } from "@/hooks/queries/use-auth";
import { signInSchema } from "@/schemas/auth.schema";

export default function SignInForm() {
  const router = useRouter();

  return (
    <Form
      schema={signInSchema}
      defaultValues={{ email: "", password: "" }}
      mutation={useSignIn()}
      onSuccess={() => router.push("/account")}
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
