// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField } from "@/components/common";
import { Input } from "@/components/ui";
import { register } from "@/lib/actions/auth";
import { registerSchema, type RegisterDetails } from "@/lib/schemas/auth";
import AccountTypeFields from "./AccountTypeFields";
import PasswordField from "./PasswordField";

const emptyDetails: RegisterDetails = {
  accountType: "customer",
  fullName: "",
  company: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterForm() {
  return (
    <Form<RegisterDetails>
      resolver={zodResolver(registerSchema)}
      defaultValues={emptyDetails}
      action={register}
      submitLabel="Create account"
    >
      <div className="flex flex-col gap-4">
        <AccountTypeFields />
        <FormField<RegisterDetails> name="fullName" label="Full name">
          {(control) => <Input autoComplete="name" {...control} />}
        </FormField>
        <FormField<RegisterDetails> name="email" label="Email">
          {(control) => <Input type="email" autoComplete="email" {...control} />}
        </FormField>
        <PasswordField
          name="password"
          label="Password"
          hint="At least 8 characters"
          autoComplete="new-password"
        />
        <PasswordField
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
        />
      </div>
    </Form>
  );
}
