// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { Form, type FieldConfig } from "@/components/common";
import { useRegister } from "@/hooks/queries/use-auth";
import { registerSchema, type RegisterDetails } from "@/schemas/auth.schema";

const fields: FieldConfig<RegisterDetails>[] = [
  { name: "fullName", type: "text", label: "Full name", inputProps: { autoComplete: "name" } },
  { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
  {
    name: "phone",
    type: "tel",
    label: "Phone number",
    description: "Choose your country code and enter your phone number",
    inputProps: { autoComplete: "tel-national" },
  },
  {
    name: "password",
    type: "password",
    label: "Password",
    description: "At least 8 characters, with a letter and a number",
    inputProps: { autoComplete: "new-password" },
  },
  {
    name: "confirmPassword",
    type: "password",
    label: "Confirm password",
    inputProps: { autoComplete: "new-password" },
  },
  { name: "referralCode", type: "text", label: "Referral code", inputProps: { autoComplete: "off" } },
  { name: "news", type: "checkbox", label: "Send me news, tips and offers by email" },
  { name: "terms", type: "checkbox", label: "I accept the terms of use and the privacy policy" },
];

/** The account is created after the code from the email, on the next page. */
export default function RegisterForm() {
  const router = useRouter();

  return (
    <Form
      schema={registerSchema}
      defaultValues={{
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        referralCode: "",
        news: false,
        terms: false,
      }}
      mutation={useRegister()}
      onSuccess={(answer, { email }) =>
        router.push(`/register/verify?${new URLSearchParams({ email })}`)
      }
      submitLabel="Create account"
      sections={[{ fields }]}
    />
  );
}
