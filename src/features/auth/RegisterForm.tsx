// coding-standard: maintained
"use client";

import { Form, type FieldConfig } from "@/components/common";
import { useRegister } from "@/hooks/use-auth";
import { registerSchema, type RegisterDetails } from "@/schemas/auth.schema";

const fields: FieldConfig<RegisterDetails>[] = [
  { name: "fullName", type: "text", label: "Full name", inputProps: { autoComplete: "name" } },
  { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
  {
    name: "password",
    type: "password",
    label: "Password",
    description: "At least 8 characters",
    inputProps: { autoComplete: "new-password" },
  },
  {
    name: "confirmPassword",
    type: "password",
    label: "Confirm password",
    inputProps: { autoComplete: "new-password" },
  },
];

export default function RegisterForm() {
  return (
    <Form
      schema={registerSchema}
      defaultValues={{
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      }}
      mutation={useRegister()}
      submitLabel="Create account"
      sections={[{ fields }]}
    />
  );
}
