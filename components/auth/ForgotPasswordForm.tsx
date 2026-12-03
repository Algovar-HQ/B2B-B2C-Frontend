// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField } from "@/components/common";
import { Input } from "@/components/ui";
import { requestPasswordReset } from "@/lib/actions/auth";
import { forgotPasswordSchema, type ForgotPasswordDetails } from "@/lib/schemas/auth";

export default function ForgotPasswordForm() {
  return (
    <Form<ForgotPasswordDetails>
      resolver={zodResolver(forgotPasswordSchema)}
      defaultValues={{ email: "" }}
      action={requestPasswordReset}
      submitLabel="Send reset link"
    >
      <FormField<ForgotPasswordDetails> name="email" label="Email">
        {(control) => <Input type="email" autoComplete="email" {...control} />}
      </FormField>
    </Form>
  );
}
