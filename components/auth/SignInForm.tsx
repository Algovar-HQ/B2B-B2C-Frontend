// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField } from "@/components/common";
import { Input } from "@/components/ui";
import { signIn } from "@/lib/actions/auth";
import { signInSchema, type SignInDetails } from "@/lib/schemas/auth";
import PasswordField from "./PasswordField";

export default function SignInForm() {
  return (
    <Form<SignInDetails>
      resolver={zodResolver(signInSchema)}
      defaultValues={{ email: "", password: "" }}
      action={signIn}
      submitLabel="Sign in"
    >
      <div className="flex flex-col gap-4">
        <FormField<SignInDetails> name="email" label="Email">
          {(control) => <Input type="email" autoComplete="email" {...control} />}
        </FormField>
        <PasswordField name="password" label="Password" autoComplete="current-password" />
      </div>
    </Form>
  );
}
